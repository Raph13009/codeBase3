---
name: boostai-prospect-sourcing
description: >-
  Runs BoostAI Consulting prospect sourcing into Twenty CRM: ORIAS COA/CIF
  lists, Ordre des experts-comptables, SIRENE, SIREN deduplication, public
  website audit when a URL is already known, scoring, and sourcing-card
  updates. Use when the user asks to source, import, or resume B2B prospects
  for insurance brokers, CGP/CIF, or accounting firms.
---

# BoostAI prospect sourcing

Automate the existing prospecting process. Do not redesign the CRM model.

## Hard rules

- Never fabricate a company, phone, website, audit finding, or score component.
- Unknown enrichment stays empty. Do not treat a missing website or phone as a defect.
- Skip SIRENE records with `opposition_diffusion_commerciale`.
- Google Places stays off unless the user explicitly enables it and accepts billing. Do not store Google ratings or review counts.
- Do not send email or start outreach.
- Do not overwrite an existing company. Deduplicate on SIREN against the whole CRM.
- Store the Twenty API key only in `~/.config/boostai/twenty.key` (mode 600). Never write it into this skill, logs, or the repo.
- If one profession is blocked, continue with the others.
- Import a relevant, identified company even when enrichment is incomplete. Set `auditVerifie` to false until a website was actually fetched.
- Save `state/checkpoint.json` after every batch.

## Sources

- COA: `https://www.orias.fr/api/document/content?id=2c9419eea232b71801a279230be25927` (list dated 2026-12-14, commission 2026-12-11). Active row = empty deletion date.
- CIF: `https://www.orias.fr/api/document/content?id=2c9419eea232b71801a2752f33884f89`.
- Accounting discovery: SIRENE NAF `69.20Z` via `https://recherche-entreprises.api.gouv.fr`. Confirm the firm appears on `https://annuaire.experts-comptables.org/` when the search responds. If the annuaire does not list the firm, still import the SIRENE identity and record `oecVerified: false`.
- Headquarters, size, and opt-out come from SIRENE, not from the ORIAS RCS city.

## Territory order

- COA: Île-de-France, then Auvergne-Rhône-Alpes, then PACA. Target 250 new SIRENs.
- CIF: Île-de-France. Target 150.
- Accounting: Île-de-France. Target 100.
- Prefer PME / TPE: category not ETI or GE, fewer than 100 employees, at most 8 open establishments.

## CRM

- Endpoint: `https://crm.boostaiconsulting.com/graphql`
- Company: `verticale` `ASSURANCE_COA` | `CGP_CIF` | `EXPERTISE_COMPTABLE`, `etape` `A_CONTACTER`, `appele` false, `statutsOrias` when ORIAS applies.
- Score uses only evidenced points: website 40, SEO/local 25, commercial size 20, verified public 06/07 15. Priority P1 75–100, P2 50–74, P3 0–49.
- Problems must match existing options: `SITE_MORT`, `SITE_LENT`, `PAS_RDV`, `MENTIONS_ORIAS_ABSENTES`.
- Attach `sourcingExamen` and `sourcingRattachement` to the department couverture and the campaign for that profession and region.
- A territory is `TERMINE` only when examined unique SIRENs reach 95% of a SIRENE-verified eligible population. Do not mark that from a partial scan.

## Run

```bash
python3 .agents/skills/boostai-prospect-sourcing/scripts/run.py
```

Resume is the same command. It reads `state/checkpoint.json` and does not re-import SIRENs already stored there or in the CRM.

Logs: `state/logs/run.jsonl`. Cache of official downloads: `state/cache/`.
