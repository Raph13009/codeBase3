"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@/lib/router-compat";
import { Icon } from "@/components/studio/motion";
import { CONTACT_EMAIL, FORM_ENDPOINT } from "@/components/studio/data";
import { notifyLead } from "@/lib/notify-lead";
import type { LeadIntent } from "@/content/types";
import { useLocale } from "@/i18n/locale-context";

/** Payload of the "boost:lead" event: lets an offer card or the quiz prefill the form. */
export type LeadPrefill = { intent?: LeadIntent; offer?: string; quiz?: string };
export const LEAD_EVENT = "boost:lead";
export const prefillLead = (detail: LeadPrefill) => window.dispatchEvent(new CustomEvent(LEAD_EVENT, { detail }));

const INTENTS: { id: LeadIntent; label: string; ia: boolean }[] = [
  { id: "diagnostic", label: "Diagnostic IA locale gratuit", ia: true },
  { id: "devis", label: "Devis IA locale", ia: true },
  { id: "projet", label: "Logiciel ou site web", ia: false },
  { id: "agents", label: "Agents et automatisation", ia: false },
];

const SECTORS = [
  "Cabinet d'avocats",
  "Étude notariale",
  "Cabinet d'expertise comptable",
  "Industrie",
  "Autre PME ou ETI",
  "Startup",
  "Autre",
];
const SIZES = ["1 à 10 personnes", "11 à 50", "51 à 250", "Plus de 250"];
const USERS = ["Moins de 5", "5 à 10", "10 à 50", "Plus de 50", "Je ne sais pas encore"];
const USES = ["Recherche dans nos documents", "Rédaction", "Résumés", "Extraction de données", "Assistant par métier", "Autre"];
const DATA_LEVELS = ["Très sensibles (secret professionnel…)", "Sensibles", "Peu sensibles"];
const HARDWARE = ["Aucun", "Un serveur existant", "Je ne sais pas"];
const TIMING = ["Moins de 3 mois", "3 à 6 mois", "Plus de 6 mois", "Pas défini"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = { name?: string; email?: string; company?: string; consent?: string };

type LeadFormProps = {
  id: string;
  intent: LeadIntent;
  title: string;
  text: string;
  /** Page path, sent with the request. */
  source: string;
};

const STEPS = [
  { title: "Réponse sous 24 h", text: "avec une première analyse de votre besoin." },
  { title: "Un échange gratuit", text: "pour cadrer le contexte, sans engagement." },
  { title: "Une proposition claire", text: "avec périmètre, étapes et chiffrage." },
];

/** Qualification form: the same FormSubmit inbox as /contact, with the fields a quote needs. */
export function LeadForm({ id, intent: initial, title, text, source }: LeadFormProps) {
  const { locale } = useLocale();
  const en = locale === "en";
  const intents = en
    ? [
        { id: "diagnostic" as const, label: "Free on-prem AI diagnostic", ia: true },
        { id: "devis" as const, label: "On-prem AI quote", ia: true },
        { id: "projet" as const, label: "Software or website", ia: false },
        { id: "agents" as const, label: "Agents and automation", ia: false },
      ]
    : INTENTS;
  const sectors = en
    ? ["Law firm", "Notarial office", "Accounting firm", "Industry", "Other SME", "Startup", "Other"]
    : SECTORS;
  const sizes = en ? ["1 to 10 people", "11 to 50", "51 to 250", "More than 250"] : SIZES;
  const users = en ? ["Fewer than 5", "5 to 10", "10 to 50", "More than 50", "Not sure yet"] : USERS;
  const uses = en
    ? ["Search in our documents", "Writing", "Summaries", "Data extraction", "Industry assistant", "Other"]
    : USES;
  const dataLevels = en
    ? ["Highly sensitive (professional secrecy…)", "Sensitive", "Low sensitivity"]
    : DATA_LEVELS;
  const hardware = en ? ["None", "An existing server", "Not sure"] : HARDWARE;
  const timing = en ? ["Less than 3 months", "3 to 6 months", "More than 6 months", "Not defined"] : TIMING;
  const steps = en
    ? [
        { title: "Reply within 24 hours", text: "with a first analysis of your need." },
        { title: "A free conversation", text: "to scope the context, with no commitment." },
        { title: "A clear proposal", text: "with perimeter, steps and pricing." },
      ]
    : STEPS;
  const formRef = useRef<HTMLFormElement>(null);
  const [intent, setIntent] = useState<LeadIntent>(initial);
  const [offer, setOffer] = useState("");
  const [quiz, setQuiz] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const isIa = intents.find((i) => i.id === intent)?.ia ?? false;

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<LeadPrefill>).detail ?? {};
      if (d.intent) setIntent(d.intent);
      if (d.offer !== undefined) setOffer(d.offer);
      if (d.quiz !== undefined) setQuiz(d.quiz);
    };
    window.addEventListener(LEAD_EVENT, onPrefill);
    return () => window.removeEventListener(LEAD_EVENT, onPrefill);
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = formRef.current!;
    const fd = new FormData(form);
    const value = (k: string) => String(fd.get(k) ?? "").trim();

    const next: Errors = {};
    if (value("name").length < 2) next.name = en ? "Enter your name." : "Indiquez votre nom.";
    if (!EMAIL_RE.test(value("email"))) next.email = en ? "This email address does not look valid." : "Cette adresse email ne semble pas valide.";
    if (value("company").length < 2) next.company = en ? "Enter your organisation." : "Indiquez votre structure.";
    if (!fd.get("consent")) next.consent = en ? "Please confirm so we can reply." : "Merci de valider pour que nous puissions vous répondre.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const label = intents.find((i) => i.id === intent)!.label;
    const out = new FormData();
    out.append("demande", label);
    if (offer) out.append("offre_choisie", offer);
    if (quiz) out.append("autodiagnostic", quiz);
    for (const key of ["name", "email", "company", "phone", "sector", "size", "users", "data", "hardware", "timing", "message"]) {
      const v = value(key);
      if (v) out.append(key, v);
    }
    const uses = fd.getAll("uses").map(String);
    if (uses.length) out.append("usages", uses.join(", "));
    out.append("page", source);
    out.append("_subject", `${label} : ${value("company")} (${source})`);
    out.append("_template", "table");
    out.append("_captcha", "false");
    out.append("_replyto", value("email"));
    if (value("_honey")) out.append("_honey", value("_honey"));

    notifyLead(out);
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: out, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", {
        lead_type: intent,
        page_path: source,
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="of-sec of-lead-sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="of-wrap of-lead-grid">
        <div className="of-lead-copy" data-reveal>
          <p className="of-kicker">
            <span>Contact</span>
          </p>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{text}</p>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title}>
                <span>0{i + 1}</span>
                <p>
                  <b>{s.title}</b> {s.text}
                </p>
              </li>
            ))}
          </ol>
          <a className="of-lead-mail" href={`mailto:${CONTACT_EMAIL}`}>
            {en ? "Or email" : "Ou écrivez à"} {CONTACT_EMAIL}
          </a>
        </div>

        {status === "done" ? (
          <div className="of-form-done" role="status" data-reveal>
            <h3>{en ? "Thanks, your request was sent." : "Merci, votre demande est partie."}</h3>
            <p>
              {en
                ? "We will get back within 24 hours with a first analysis. If urgent, email"
                : "Nous revenons vers vous sous 24 h avec une première analyse. Si votre demande est urgente, écrivez-nous à"}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        ) : (
          <form className="of-form" ref={formRef} onSubmit={submit} noValidate data-reveal style={{ ["--d" as string]: "0.1s" }}>
            <fieldset>
              <legend>{en ? "Your request" : "Votre demande"}</legend>
              <div className="of-chips" role="radiogroup" aria-label={en ? "Request type" : "Type de demande"}>
                {intents.map((i) => (
                  <label className="of-chip" key={i.id}>
                    <input type="radio" name="intent" value={i.id} checked={intent === i.id} onChange={() => setIntent(i.id)} />
                    <span>{i.label}</span>
                  </label>
                ))}
              </div>
              {offer ? (
                <p className="of-note" style={{ margin: 0 }}>
                  {en ? "Selected offer:" : "Offre sélectionnée :"} <b>{offer}</b>.{" "}
                  <button type="button" className="of-quiz-back" onClick={() => setOffer("")}>
                    {en ? "Remove" : "Retirer"}
                  </button>
                </p>
              ) : null}
            </fieldset>

            <div className="of-form-grid">
              <div className="of-field">
                <label htmlFor={`${id}-name`}>{en ? "Name *" : "Nom *"}</label>
                <input
                  className="of-input"
                  id={`${id}-name`}
                  name="name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? `${id}-name-e` : undefined}
                />
                {errors.name ? (
                  <span className="of-error" id={`${id}-name-e`}>
                    {errors.name}
                  </span>
                ) : null}
              </div>
              <div className="of-field">
                <label htmlFor={`${id}-email`}>{en ? "Work email *" : "Email professionnel *"}</label>
                <input
                  className="of-input"
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? `${id}-email-e` : undefined}
                />
                {errors.email ? (
                  <span className="of-error" id={`${id}-email-e`}>
                    {errors.email}
                  </span>
                ) : null}
              </div>
              <div className="of-field">
                <label htmlFor={`${id}-company`}>{en ? "Organisation *" : "Structure *"}</label>
                <input
                  className="of-input"
                  id={`${id}-company`}
                  name="company"
                  autoComplete="organization"
                  aria-invalid={!!errors.company}
                  aria-describedby={errors.company ? `${id}-company-e` : undefined}
                />
                {errors.company ? (
                  <span className="of-error" id={`${id}-company-e`}>
                    {errors.company}
                  </span>
                ) : null}
              </div>
              <div className="of-field">
                <label htmlFor={`${id}-phone`}>{en ? "Phone (optional)" : "Téléphone (facultatif)"}</label>
                <input className="of-input" id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="of-field">
                <label htmlFor={`${id}-sector`}>{en ? "Industry" : "Secteur"}</label>
                <select className="of-select" id={`${id}-sector`} name="sector" defaultValue="">
                  <option value="">{en ? "Choose" : "Choisir"}</option>
                  {sectors.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="of-field">
                <label htmlFor={`${id}-size`}>{en ? "Organisation size" : "Taille de la structure"}</label>
                <select className="of-select" id={`${id}-size`} name="size" defaultValue="">
                  <option value="">{en ? "Choose" : "Choisir"}</option>
                  {sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              {isIa ? (
                <>
                  <div className="of-field">
                    <label htmlFor={`${id}-users`}>{en ? "AI users" : "Utilisateurs de l'IA"}</label>
                    <select className="of-select" id={`${id}-users`} name="users" defaultValue="">
                      <option value="">{en ? "Choose" : "Choisir"}</option>
                      {users.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="of-field">
                    <label htmlFor={`${id}-timing`}>{en ? "Timeline" : "Échéance"}</label>
                    <select className="of-select" id={`${id}-timing`} name="timing" defaultValue="">
                      <option value="">{en ? "Choose" : "Choisir"}</option>
                      {timing.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="of-field of-field--wide">
                    <label htmlFor={`${id}-data`}>{en ? "Document sensitivity" : "Sensibilité des documents"}</label>
                    <select className="of-select" id={`${id}-data`} name="data" defaultValue="">
                      <option value="">{en ? "Choose" : "Choisir"}</option>
                      {dataLevels.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="of-field of-field--wide">
                    <label htmlFor={`${id}-hardware`}>{en ? "Hardware already available" : "Matériel déjà disponible"}</label>
                    <select className="of-select" id={`${id}-hardware`} name="hardware" defaultValue="">
                      <option value="">{en ? "Choose" : "Choisir"}</option>
                      {hardware.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <fieldset className="of-field of-field--wide">
                    <legend>{en ? "Planned uses" : "Usages envisagés"}</legend>
                    <div className="of-chips">
                      {uses.map((u) => (
                        <label className="of-chip" key={u}>
                          <input type="checkbox" name="uses" value={u} />
                          <span>{u}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </>
              ) : null}

              <div className="of-field of-field--wide">
                <label htmlFor={`${id}-message`}>{en ? "Your context (optional)" : "Votre contexte (facultatif)"}</label>
                <textarea
                  className="of-textarea"
                  id={`${id}-message`}
                  name="message"
                  placeholder={isIa ? (en ? "Documents involved, current tools, security constraints…" : "Documents concernés, outils actuels, contraintes de sécurité…") : (en ? "Your need in a few lines…" : "Votre besoin en quelques lignes…")}
                />
              </div>
            </div>

            <div className="of-hp" aria-hidden="true">
              <label>
                Ne pas remplir <input name="_honey" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div>
              <label className="of-consent">
                <input type="checkbox" name="consent" aria-invalid={!!errors.consent} />
                <span>
                  {en
                    ? "I agree that this information may be used to reply to my request. It is not sold or used for other purposes."
                    : "J'accepte que ces informations soient utilisées pour répondre à ma demande. Elles ne sont ni revendues ni utilisées à d'autres fins."}{" "}
                  <Link to="/ocr-terms">{en ? "Privacy" : "Confidentialité"}</Link>
                </span>
              </label>
              {errors.consent ? <span className="of-error">{errors.consent}</span> : null}
            </div>

            {status === "error" ? (
              <p className="of-form-msg" role="alert">
                {en ? "Sending failed. Try again, or email" : "L'envoi n'a pas abouti. Réessayez, ou écrivez-nous à"}{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            ) : null}

            <div className="of-form-foot">
              <button type="submit" className="of-btn" disabled={status === "sending"}>
                {status === "sending" ? (en ? "Sending…" : "Envoi…") : intent === "devis" ? (en ? "Request a quote" : "Demander un devis") : (en ? "Send my request" : "Envoyer ma demande")}
                <Icon name="arrow" />
              </button>
              <small>{en ? "Reply within 24 hours. No commitment." : "Réponse sous 24 h. Sans engagement."}</small>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
