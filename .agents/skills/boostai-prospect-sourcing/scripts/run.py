#!/usr/bin/env python3
"""BoostAI prospect sourcing. Resumable. No Google Places. No fabricated fields."""

from __future__ import annotations

import json
import re
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CFG = json.loads((ROOT / "config.json").read_text())
STATE = ROOT / "state"
CACHE = STATE / "cache"
LOG = STATE / "logs" / "run.jsonl"
CKPT = STATE / "checkpoint.json"
KEY_PATH = Path.home() / ".config" / "boostai" / "twenty.key"
TODAY = date.today().isoformat()
UA = "BoostAI-ProspectSourcing/1.0 (internal CRM import; contact crm.boostaiconsulting.com)"

EFFECTIF = {
    "00": "E_1_2",
    "01": "E_1_2",
    "02": "E_3_5",
    "03": "E_6_9",
    "11": "E_10_PLUS",
    "12": "E_10_PLUS",
    "21": "E_10_PLUS",
}
VERTICALE = {"COA": "ASSURANCE_COA", "CIF": "CGP_CIF", "EC": "EXPERTISE_COMPTABLE"}
STATUT = {"COA": "COA", "CIF": "CIF"}
REGION_ORDER = {"COA": ["IDF", "ARA", "PACA"], "CIF": ["IDF"], "EC": ["IDF"]}


def log(event: dict) -> None:
    LOG.parent.mkdir(parents=True, exist_ok=True)
    event["ts"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    with LOG.open("a") as f:
        f.write(json.dumps(event, ensure_ascii=False) + "\n")


def load_ckpt() -> dict:
    if CKPT.exists():
        return json.loads(CKPT.read_text())
    return {
        "imported": {},
        "excluded": {},
        "sirene": {},
        "campaigns": {},
        "stats": {"examined": 0, "imported": 0, "duplicates": 0, "optOut": 0, "sireneCalls": 0, "siteChecks": 0},
    }


def save_ckpt(ck: dict) -> None:
    STATE.mkdir(parents=True, exist_ok=True)
    tmp = CKPT.with_suffix(".tmp")
    tmp.write_text(json.dumps(ck, ensure_ascii=False))
    tmp.replace(CKPT)


def http_json(url: str, payload: dict | None = None, headers: dict | None = None, timeout: int = 60) -> dict:
    data = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(url, data=data, headers={"User-Agent": UA, "Accept": "application/json", **(headers or {})})
    if payload is not None:
        req.add_header("Content-Type", "application/json")
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as res:
                return json.loads(res.read().decode())
        except urllib.error.HTTPError as e:
            body = e.read().decode(errors="replace")[:500]
            if e.code in (429, 500, 502, 503) and attempt < 4:
                time.sleep(2 + attempt * 2)
                continue
            raise RuntimeError(f"HTTP {e.code} {url} {body}") from e
        except urllib.error.URLError:
            if attempt < 4:
                time.sleep(2 + attempt)
                continue
            raise
    raise RuntimeError(url)


def gql(query: str, variables: dict | None = None) -> dict:
    key = KEY_PATH.read_text().strip()
    for attempt in range(6):
        out = http_json(
            CFG["graphql"],
            {"query": query, "variables": variables or {}},
            {"Authorization": f"Bearer {key}"},
        )
        if out.get("errors"):
            msg = json.dumps(out["errors"], ensure_ascii=False)
            if "RATE_LIMITED" in msg or "Rate limit" in msg:
                time.sleep(15 + attempt * 5)
                continue
            raise RuntimeError(msg[:800])
        time.sleep(0.7)
        return out["data"]
    raise RuntimeError("Twenty rate limit persisted")


def download_orias(kind: str) -> Path:
    CACHE.mkdir(parents=True, exist_ok=True)
    dest = CACHE / f"orias-{kind.lower()}.csv"
    if dest.exists() and dest.stat().st_size > 1000:
        return dest
    req = urllib.request.Request(CFG["orias"][kind], headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=90) as res:
        raw = res.read()
    text = raw.decode("latin-1")
    dest.write_text(text)
    log({"event": "download", "kind": kind, "bytes": len(raw)})
    return dest


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s or "")
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^A-Z0-9]+", " ", s.upper()).strip()


def parse_orias(kind: str) -> list[dict]:
    lines = download_orias(kind).read_text().splitlines()
    rows = []
    for line in lines[1:]:
        p = line.split(";")
        if len(p) < 7:
            continue
        if p[5].strip():
            continue
        siren = re.sub(r"\D", "", p[2])
        if len(siren) != 9:
            continue
        rows.append({"profession": kind, "orias": p[1].strip(), "siren": siren, "rcs": norm(p[3])})
    return rows


def crm_sirens() -> set[str]:
    cache = STATE / "crm_sirens.json"
    found = set()
    cursor = None
    while True:
        q = """query($after: String) { companies(first: 200, after: $after) { pageInfo { hasNextPage endCursor } edges { node { siren } } } }"""
        data = gql(q, {"after": cursor})["companies"]
        for e in data["edges"]:
            s = re.sub(r"\D", "", (e["node"].get("siren") or ""))
            if len(s) == 9:
                found.add(s)
        if not data["pageInfo"]["hasNextPage"]:
            break
        cursor = data["pageInfo"]["endCursor"]
    STATE.mkdir(parents=True, exist_ok=True)
    cache.write_text(json.dumps(sorted(found)))
    log({"event": "crm_sirens", "count": len(found)})
    return found


def sirene_by_siren(siren: str, ck: dict) -> dict | None:
    if siren in ck["sirene"]:
        return ck["sirene"][siren]
    qs = urllib.parse.urlencode({"q": siren, "per_page": 5})
    data = http_json(f"{CFG['sirene']}?{qs}")
    ck["stats"]["sireneCalls"] += 1
    hit = None
    for row in data.get("results") or []:
        if row.get("siren") == siren:
            hit = row
            break
    siege = (hit or {}).get("siege") or {}
    packed = None
    if hit:
        packed = {
            "name": hit.get("nom_complet") or hit.get("nom_raison_sociale"),
            "active": hit.get("etat_administratif") == "A",
            "optOut": bool(hit.get("opposition_diffusion_commerciale")),
            "category": hit.get("categorie_entreprise"),
            "tranche": hit.get("tranche_effectif_salarie"),
            "naf": hit.get("activite_principale"),
            "openSites": hit.get("nombre_etablissements_ouverts") or 0,
            "dept": (siege.get("departement") or "").zfill(2) if siege.get("departement") else "",
            "city": siege.get("libelle_commune"),
            "postcode": siege.get("code_postal"),
            "street": " ".join(x for x in [siege.get("numero_voie"), siege.get("type_voie"), siege.get("libelle_voie")] if x),
        }
    ck["sirene"][siren] = packed
    time.sleep(0.15)
    return packed


def eligible_size(info: dict) -> str | None:
    if not info or not info.get("active"):
        return "inactive"
    if info.get("optOut"):
        return "opt-out commercial"
    if info.get("category") in ("ETI", "GE"):
        return f"taille {info.get('category')}"
    if (info.get("openSites") or 0) > 8:
        return "reseau multi-etablissements"
    tranche = info.get("tranche") or ""
    if tranche and tranche not in EFFECTIF and tranche not in ("NN", "null"):
        return f"effectif tranche {tranche}"
    return None


def region_of(dept: str) -> str | None:
    for region, deps in CFG["regionDepartments"].items():
        if dept in deps:
            return region
    return None


def priority(score: int) -> str:
    if score >= 75:
        return "P1"
    if score >= 50:
        return "P2"
    return "P3"


def commercial_points(info: dict) -> int:
    tranche = info.get("tranche") or ""
    if tranche in ("00", "01", "02", "03"):
        return 20
    if tranche in ("11", "12"):
        return 15
    if tranche == "21":
        return 10
    if info.get("category") == "PME":
        return 10
    return 0


def audit_site(url: str, ck: dict) -> dict:
    """Only records problems visible on a fetch of a URL already supplied. None found here by default."""
    ck["stats"]["siteChecks"] += 1
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    started = time.time()
    try:
        with urllib.request.urlopen(req, timeout=12) as res:
            body = res.read(200_000).decode("utf-8", errors="replace")
            status = res.status
            final = res.geturl()
    except Exception as exc:
        return {"ok": False, "problems": ["SITE_MORT"], "evidence": str(exc)[:180], "elapsed": round(time.time() - started, 2)}
    elapsed = time.time() - started
    problems = []
    evidence = []
    if status >= 400:
        problems.append("SITE_MORT")
        evidence.append(f"HTTP {status}")
    if elapsed > 4:
        problems.append("SITE_LENT")
        evidence.append(f"reponse {elapsed:.1f}s")
    low = body.lower()
    if "name=\"viewport\"" not in low and "name='viewport'" not in low:
        evidence.append("balise viewport absente")
    if not re.search(r"prendre rendez-vous|reservation|calendly|rdv", low):
        problems.append("PAS_RDV")
        evidence.append("aucun module de rendez-vous visible dans le HTML")
    phones = set(re.findall(r"(?:\+33|0)\s*[67](?:[\s\.\-]*\d{2}){4}", body))
    return {
        "ok": status < 400,
        "problems": problems,
        "evidence": "; ".join(evidence),
        "elapsed": round(elapsed, 2),
        "final": final,
        "phones": list(phones)[:3],
        "hasViewport": "balise viewport absente" not in evidence,
    }


def create_company(row: dict, info: dict, score: int, problems: list[str], phone: str | None, site: str | None) -> str:
    data = {
        "name": (info.get("name") or row["siren"])[:255],
        "siren": row["siren"],
        "departement": info.get("dept") or "",
        "verticale": VERTICALE[row["profession"]],
        "etape": "A_CONTACTER",
        "appele": False,
        "priorite": priority(score),
        "score": score,
        "auditVerifie": bool(site),
        "ajouteLe": TODAY,
        "independance": "INDEPENDANT",
        "address": {
            "addressStreet1": info.get("street") or "",
            "addressPostcode": info.get("postcode") or "",
            "addressCity": (info.get("city") or "").title(),
            "addressCountry": "France",
        },
    }
    if info.get("tranche") in EFFECTIF:
        data["effectif"] = EFFECTIF[info["tranche"]]
    if row["profession"] in STATUT:
        data["numeroOrias"] = row.get("orias") or ""
        data["statutsOrias"] = [STATUT[row["profession"]]]
    if problems:
        data["problemesDetectes"] = problems
    if phone:
        digits = re.sub(r"\D", "", phone)
        if digits.startswith("33"):
            digits = "0" + digits[2:]
        data["telephone"] = {"primaryPhoneNumber": digits, "primaryPhoneCountryCode": "FR", "primaryPhoneCallingCode": "+33"}
    if site:
        data["domainName"] = {"primaryLinkUrl": site, "primaryLinkLabel": site}
    q = """mutation($data: CompanyCreateInput!) { createCompany(data: $data) { id } }"""
    return gql(q, {"data": data})["createCompany"]["id"]


def connect(obj: str, data: dict) -> str:
    mutation = f"mutation($data: {obj}CreateInput!) {{ create{obj}(data: $data) {{ id }} }}"
    return gql(mutation, {"data": data})[f"create{obj}"]["id"]


def update(obj: str, rid: str, data: dict) -> None:
    mutation = f"mutation($id: UUID!, $data: {obj}UpdateInput!) {{ update{obj}(id: $id, data: $data) {{ id }} }}"
    gql(mutation, {"id": rid, "data": data})


def load_couvertures() -> dict[tuple[str, str], str]:
    """(profession code, dept) -> couverture id. Paged."""
    out = {}
    cursor = None
    while True:
        q = """query($after: String) { sourcingCouvertures(first: 200, after: $after) { pageInfo { hasNextPage endCursor } edges { node { id name } } } }"""
        data = gql(q, {"after": cursor})["sourcingCouvertures"]
        for e in data["edges"]:
            name = e["node"]["name"] or ""
            code = None
            if name.startswith("Courtier en assurance (COA)"):
                code = "COA"
            elif name.startswith("Conseiller en gestion de patrimoine"):
                code = "CIF"
            elif name.startswith("Expert-comptable"):
                code = "EC"
            m = re.match(r".*·\s*(\d{2,3})\s", name)
            if code and m:
                out[(code, m.group(1))] = e["node"]["id"]
        if not data["pageInfo"]["hasNextPage"]:
            break
        cursor = data["pageInfo"]["endCursor"]
    return out


def ensure_campaign(ck: dict, profession: str, region: str) -> str:
    key = f"{profession}-{region}"
    if key in ck["campaigns"]:
        return ck["campaigns"][key]
    label = {"COA": "COA", "CIF": "CGP/CIF", "EC": "Experts-comptables"}[profession]
    region_name = {"IDF": "Île-de-France", "ARA": "Auvergne-Rhône-Alpes", "PACA": "PACA"}[region]
    source = CFG["orias"].get(profession, CFG["sirene"])
    data = {
        "name": f"{label} {region_name} — lot {TODAY}",
        "statut": "IMPORT",
        "priorite": "P2",
        "sourceDonnees": "ORIAS + SIRENE" if profession in ("COA", "CIF") else "SIRENE 69.20Z + annuaire OEC",
        "lienSource": source,
        "dateDernierSourcing": TODAY,
        "objectifQualifies": CFG["targets"][profession],
        "professionId": CFG["professions"][profession],
        "zoneId": CFG["zones"][region],
    }
    cid = connect("SourcingCampagne", data)
    ck["campaigns"][key] = cid
    log({"event": "campaign", "id": cid, "name": data["name"]})
    return cid


def oec_listed(name: str) -> bool | None:
    if not name:
        return None
    qs = urllib.parse.urlencode({"comptable": name[:80]})
    req = urllib.request.Request(f"{CFG['oecSearch']}?{qs}", headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=20) as res:
            html = res.read(150_000).decode("utf-8", errors="replace")
    except Exception:
        return None
    token = norm(name).split(" ")[0]
    if len(token) < 4:
        return None
    return token in norm(re.sub("<[^>]+>", " ", html))


def sirene_accountants(dept: str, page: int) -> list[dict]:
    qs = urllib.parse.urlencode({
        "activite_principale": "69.20Z",
        "code_departement": dept,
        "etat_administratif": "A",
        "per_page": 25,
        "page": page,
    })
    data = http_json(f"{CFG['sirene']}?{qs}")
    return data.get("results") or []


def consider(ck: dict, known: set[str], row: dict, info: dict, couv: dict, batch_touch: dict) -> str:
    siren = row["siren"]
    if siren in known or siren in ck["imported"]:
        ck["stats"]["duplicates"] += 1
        ck["excluded"][siren] = "deja dans le CRM"
        return "duplicate"
    reason = eligible_size(info)
    region = region_of(info.get("dept") or "")
    key = f"{row['profession']}:{siren}"
    if reason:
        if reason == "opt-out commercial":
            ck["stats"]["optOut"] += 1
        ck["excluded"][key] = reason
        return "excluded"
    if region not in REGION_ORDER[row["profession"]]:
        ck["excluded"][key] = f"hors territoire ({info.get('dept')})"
        return "excluded"
    if sum(1 for v in ck["imported"].values() if v["profession"] == row["profession"]) >= CFG["targets"][row["profession"]]:
        return "full"
    score = commercial_points(info)
    problems: list[str] = []
    phone = None
    site = None
    # Website and Google Business Profile are not inferred. Places API is disabled.
    cid = create_company(row, info, score, problems, phone, site)
    camp = ensure_campaign(ck, row["profession"], region)
    couv_id = couv.get((row["profession"], info.get("dept")))
    connect("SourcingExamen", {
        "name": f"{siren} {info.get('name') or ''}"[:255],
        "siren": siren,
        "exclu": False,
        "mobileTrouve": False,
        "motif": "Enrichissement incomplet: site et telephone non verifies. Pas de Google Places.",
        "entrepriseId": cid,
        "campagneId": camp,
        **({"couvertureId": couv_id} if couv_id else {}),
    })
    if couv_id:
        connect("SourcingRattachement", {
            "name": f"{siren}"[:255],
            "entrepriseId": cid,
            "couvertureId": couv_id,
        })
    ck["imported"][siren] = {
        "id": cid,
        "profession": row["profession"],
        "region": region,
        "dept": info.get("dept"),
        "score": score,
        "priority": priority(score),
        "mobile": False,
        "site": False,
        "oecVerified": row.get("oecVerified"),
        "couverture": couv_id,
        "campaign": camp,
    }
    known.add(siren)
    ck["stats"]["imported"] += 1
    batch_touch[couv_id or region] = batch_touch.get(couv_id or region, 0) + 1
    return "imported"


def refresh_couvertures(ck: dict, couv: dict) -> None:
    by_couv = defaultdict(lambda: {"imported": 0, "examined": 0, "excluded": 0, "mobile": 0})
    for siren, rec in ck["imported"].items():
        key = rec.get("couverture")
        if not key:
            continue
        by_couv[key]["imported"] += 1
        by_couv[key]["examined"] += 1
        if rec.get("mobile"):
            by_couv[key]["mobile"] += 1
    for siren, reason in ck["excluded"].items():
        info = ck["sirene"].get(siren) or {}
        if not isinstance(info, dict):
            continue
        dept = info.get("dept")
        # exclusion may belong to several professions; attribute only when a single import profession is known
    for cid, counts in by_couv.items():
        if not cid or not isinstance(cid, str) or len(cid) < 30:
            continue
        update("SourcingCouverture", cid, {
            "nombreImportees": counts["imported"],
            "nombreEntreprises": counts["imported"],
            "nombreExaminees": counts["examined"],
            "nombresMobiles": counts["mobile"],
            "dateDernierSourcing": TODAY,
            "sourceMarche": "SIRENE + ORIAS ou OEC",
            "lienSourceMarche": CFG["sirene"],
            "fiabiliteMarche": "ESTIMEE",
            "statut": "PARTIEL",
            "notes": "Lot automatique. Taille de marche non close: scan partiel, couverture non marquee terminee.",
        })


def repair_orphans(ck: dict, couv: dict) -> None:
    """Companies created before campaign relations were fixed."""
    if not LOG.exists():
        return
    sirens = []
    for line in LOG.read_text().splitlines():
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        if ev.get("event") == "import_error" and ev.get("siren"):
            sirens.append(ev["siren"])
    for siren in dict.fromkeys(sirens):
        if siren in ck["imported"]:
            continue
        data = gql(
            """query($s: String!) { companies(filter: { siren: { eq: $s } }, first: 1) { edges { node { id departement } } } }""",
            {"s": siren},
        )["companies"]["edges"]
        if not data:
            continue
        info = ck["sirene"].get(siren) or {}
        dept = (info.get("dept") if isinstance(info, dict) else None) or data[0]["node"].get("departement")
        region = region_of(dept or "")
        if not region:
            continue
        cid = data[0]["node"]["id"]
        camp = ensure_campaign(ck, "COA", region)
        couv_id = couv.get(("COA", dept))
        connect("SourcingExamen", {
            "name": siren,
            "siren": siren,
            "exclu": False,
            "mobileTrouve": False,
            "motif": "Enrichissement incomplet: site et telephone non verifies. Pas de Google Places.",
            "entrepriseId": cid,
            "campagneId": camp,
            **({"couvertureId": couv_id} if couv_id else {}),
        })
        if couv_id:
            connect("SourcingRattachement", {"name": siren, "entrepriseId": cid, "couvertureId": couv_id})
        ck["imported"][siren] = {
            "id": cid, "profession": "COA", "region": region, "dept": dept,
            "score": commercial_points(info if isinstance(info, dict) else {}),
            "priority": "P3", "mobile": False, "site": False, "oecVerified": None,
            "couverture": couv_id, "campaign": camp,
        }
        log({"event": "repaired", "siren": siren, "id": cid})
    save_ckpt(ck)


def run() -> None:
    ck = load_ckpt()
    known = crm_sirens()
    known.update(ck["imported"].keys())
    couv = load_couvertures()
    repair_orphans(ck, couv)
    known.update(ck["imported"].keys())
    log({"event": "start", "known": len(known), "imported": len(ck["imported"]), "couvertures": len(couv)})

    for profession in ("COA", "CIF"):
        have = sum(1 for v in ck["imported"].values() if v["profession"] == profession)
        if have >= CFG["targets"][profession]:
            continue
        rows = parse_orias(profession)
        def sort_key(r):
            for i, region in enumerate(REGION_ORDER[profession]):
                if r["rcs"] in CFG["rcsPriority"][region] or any(r["rcs"].startswith(x) for x in CFG["rcsPriority"][region]):
                    return (i, r["siren"])
            return (9, r["siren"])
        rows.sort(key=sort_key)
        batch = 0
        for row in rows:
            if sum(1 for v in ck["imported"].values() if v["profession"] == profession) >= CFG["targets"][profession]:
                break
            if row["siren"] in known or f"{profession}:{row['siren']}" in ck["excluded"]:
                continue
            # First pass only RCS greffes of the target regions. Headquarters are still checked in SIRENE.
            if sort_key(row)[0] == 9:
                continue
            try:
                info = sirene_by_siren(row["siren"], ck)
            except Exception as exc:
                log({"event": "sirene_error", "siren": row["siren"], "error": str(exc)[:240]})
                continue
            ck["stats"]["examined"] += 1
            if not info:
                ck["excluded"][f"{profession}:{row['siren']}"] = "SIRENE introuvable"
                continue
            try:
                status = consider(ck, known, row, info, couv, {})
            except Exception as exc:
                log({"event": "import_error", "siren": row["siren"], "error": str(exc)[:500]})
                ck["excluded"].pop(f"{profession}:{row['siren']}", None)
                continue
            if status == "imported":
                batch += 1
                log({"event": "import", "siren": row["siren"], "profession": profession, "dept": info.get("dept"), "name": info.get("name")})
                if batch % 10 == 0:
                    save_ckpt(ck)
            if batch and batch % CFG["batchSize"] == 0:
                save_ckpt(ck)
                log({"event": "checkpoint", "profession": profession, "imported": len(ck["imported"])})
            if status == "full":
                break
        save_ckpt(ck)

    have_ec = sum(1 for v in ck["imported"].values() if v["profession"] == "EC")
    if have_ec < CFG["targets"]["EC"]:
        for dept in CFG["regionDepartments"]["IDF"]:
            if sum(1 for v in ck["imported"].values() if v["profession"] == "EC") >= CFG["targets"]["EC"]:
                break
            for page in range(1, 81):
                if sum(1 for v in ck["imported"].values() if v["profession"] == "EC") >= CFG["targets"]["EC"]:
                    break
                try:
                    results = sirene_accountants(dept, page)
                except Exception as exc:
                    log({"event": "ec_page_error", "dept": dept, "page": page, "error": str(exc)[:200]})
                    break
                ck["stats"]["sireneCalls"] += 1
                if not results:
                    break
                for hit in results:
                    siren = hit.get("siren")
                    if not siren or siren in known or f"EC:{siren}" in ck["excluded"]:
                        if siren in known:
                            ck["stats"]["duplicates"] += 1
                        continue
                    siege = hit.get("siege") or {}
                    info = {
                        "name": hit.get("nom_complet"),
                        "active": hit.get("etat_administratif") == "A",
                        "optOut": bool(hit.get("opposition_diffusion_commerciale")),
                        "category": hit.get("categorie_entreprise"),
                        "tranche": hit.get("tranche_effectif_salarie"),
                        "naf": hit.get("activite_principale"),
                        "openSites": hit.get("nombre_etablissements_ouverts") or 0,
                        "dept": (siege.get("departement") or dept).zfill(2) if (siege.get("departement") or dept) else dept,
                        "city": siege.get("libelle_commune"),
                        "postcode": siege.get("code_postal"),
                        "street": " ".join(x for x in [siege.get("numero_voie"), siege.get("type_voie"), siege.get("libelle_voie")] if x),
                    }
                    ck["sirene"][siren] = info
                    ck["stats"]["examined"] += 1
                    listed = oec_listed(info.get("name") or "")
                    row = {"profession": "EC", "siren": siren, "orias": "", "oecVerified": listed}
                    status = consider(ck, known, row, info, couv, {})
                    if status == "imported":
                        log({"event": "import", "siren": siren, "profession": "EC", "oec": listed, "name": info.get("name")})
                    if len(ck["imported"]) % CFG["batchSize"] == 0:
                        save_ckpt(ck)
                save_ckpt(ck)
                time.sleep(0.2)

    save_ckpt(ck)
    try:
        refresh_couvertures(ck, couv)
    except Exception as exc:
        log({"event": "couverture_update_error", "error": str(exc)[:400]})
    save_ckpt(ck)
    by_prof = defaultdict(int)
    by_pri = defaultdict(int)
    for rec in ck["imported"].values():
        by_prof[rec["profession"]] += 1
        by_pri[rec["priority"]] += 1
    summary = {
        "event": "done",
        "imported": len(ck["imported"]),
        "byProfession": dict(by_prof),
        "byPriority": dict(by_pri),
        "stats": ck["stats"],
        "excluded": len(ck["excluded"]),
        "mobiles": sum(1 for v in ck["imported"].values() if v.get("mobile")),
    }
    log(summary)
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    run()
