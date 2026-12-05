"use client";

import { useState } from "react";
import { Icon, StLink } from "@/components/studio/motion";
import { prefillLead } from "@/components/offer/LeadForm";

/**
 * Six-question self-assessment. It scores how much sense a local AI makes,
 * says so honestly (including "probably premature") and hands the answers to the form.
 */

type Option = { label: string; score: number };
type Question = { q: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    q: "Quels documents voulez-vous exploiter avec l'IA ?",
    options: [
      { label: "Dossiers clients couverts par un secret professionnel", score: 3 },
      { label: "Documents internes confidentiels (contrats, RH, finance)", score: 2 },
      { label: "Documentation technique ou savoir-faire industriel", score: 2 },
      { label: "Documents peu sensibles", score: 0 },
    ],
  },
  {
    q: "Vos équipes utilisent-elles déjà des IA en ligne ?",
    options: [
      { label: "Oui, régulièrement et sans cadre précis", score: 3 },
      { label: "De temps en temps", score: 2 },
      { label: "Non, c'est interdit ou inutilisé", score: 1 },
      { label: "Je ne sais pas", score: 2 },
    ],
  },
  {
    q: "Combien de personnes utiliseraient l'assistant ?",
    options: [
      { label: "Moins de 5", score: 0 },
      { label: "5 à 20", score: 1 },
      { label: "20 à 100", score: 2 },
      { label: "Plus de 100", score: 3 },
    ],
  },
  {
    q: "Où sont stockés vos documents aujourd'hui ?",
    options: [
      { label: "Serveurs internes, partages réseau ou GED sur site", score: 2 },
      { label: "Cloud (SharePoint, Drive…) ou un mélange", score: 1 },
      { label: "Surtout papier ou fichiers dispersés", score: 0 },
    ],
  },
  {
    q: "Quelles contraintes de sécurité ou de réseau ?",
    options: [
      { label: "Site isolé, ou politique de sécurité qui exclut le cloud", score: 3 },
      { label: "Prudence, sans interdiction formelle", score: 2 },
      { label: "Aucune contrainte particulière", score: 1 },
    ],
  },
  {
    q: "Quand souhaitez-vous démarrer ?",
    options: [
      { label: "Dans les 3 mois", score: 2 },
      { label: "Dans 3 à 6 mois", score: 1 },
      { label: "Plus tard", score: 0 },
      { label: "Pas défini", score: 1 },
    ],
  },
];

const MAX = QUESTIONS.reduce((n, q) => n + Math.max(...q.options.map((o) => o.score)), 0);

const RESULTS = {
  high: {
    label: "Pertinence forte",
    title: "Votre situation correspond aux cas où une IA locale se justifie.",
    text: "Données sensibles, usage probable et utilisateurs nombreux : l'investissement a de bonnes chances d'être rentabilisé. Un diagnostic permet de dimensionner le serveur et de choisir le premier périmètre documentaire.",
    steps: ["Cadrer les cas d'usage prioritaires", "Estimer le matériel nécessaire", "Définir le premier périmètre de documents"],
  },
  mid: {
    label: "À étudier",
    title: "Une IA locale peut avoir du sens, sans que ce soit une évidence.",
    text: "Selon vos contraintes, un service cloud avec garanties contractuelles pourrait suffire. Le diagnostic gratuit sert précisément à trancher, sans vous pousser vers le matériel.",
    steps: ["Comparer IA locale et service cloud encadré", "Évaluer le niveau de sensibilité réel", "Chiffrer l'option qui reste en lice"],
  },
  low: {
    label: "Probablement prématuré",
    title: "Aujourd'hui, une IA locale n'est sans doute pas votre priorité.",
    text: "Peu de données sensibles, peu d'utilisateurs ou un projet lointain : le matériel ne serait pas rentabilisé. Un usage cloud encadré, ou un premier agent sur un processus précis, serait plus adapté. Nous pouvons en parler quand même.",
    steps: ["Cadrer un usage cloud encadré", "Identifier un processus à automatiser", "Revoir la question plus tard"],
  },
} as const;

const levelOf = (score: number) => (score >= Math.round(MAX * 0.62) ? "high" : score >= Math.round(MAX * 0.32) ? "mid" : "low");

/** "Autodiagnostic" quiz of the IA locale landing page. */
export function ReadinessQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = step >= QUESTIONS.length;

  const choose = (index: number) => {
    const next = [...answers.slice(0, step), index];
    setAnswers(next);
    setStep(step + 1);
  };

  const score = answers.reduce((n, a, i) => n + QUESTIONS[i].options[a].score, 0);
  const result = RESULTS[levelOf(score)];

  const summary = () =>
    `${result.label} (score ${score}/${MAX}) · ` +
    answers.map((a, i) => `${i + 1}. ${QUESTIONS[i].options[a].label}`).join(" | ");

  if (done) {
    return (
      <div className="of-quiz of-result" role="status">
        <p className="of-level">{result.label}</p>
        <h3>{result.title}</h3>
        <p>{result.text}</p>
        <ul>
          {result.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="of-actions">
          <StLink href="#diagnostic" className="of-btn" onNavigate={() => prefillLead({ intent: "diagnostic", quiz: summary() })}>
            Réserver mon diagnostic gratuit <Icon name="arrow" />
          </StLink>
          <button
            type="button"
            className="of-btn of-btn--ghost"
            onClick={() => {
              setStep(0);
              setAnswers([]);
            }}
          >
            Refaire le test
          </button>
        </div>
        <small>
          Résultat indicatif, calculé dans votre navigateur : il ne constitue ni un avis juridique ni un avis de conformité.
          Vos réponses ne sont transmises que si vous envoyez le formulaire.
        </small>
      </div>
    );
  }

  const question = QUESTIONS[step];
  return (
    <div className="of-quiz">
      <div className="of-quiz-bar" aria-hidden="true">
        <i style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
      </div>
      <p className="of-quiz-count">
        Question {step + 1} sur {QUESTIONS.length}
      </p>
      <fieldset>
        <legend>{question.q}</legend>
        <div className="of-quiz-options" role="radiogroup" aria-label={question.q}>
          {question.options.map((o, i) => (
            <button
              type="button"
              role="radio"
              aria-checked={answers[step] === i}
              className="of-quiz-opt"
              key={o.label}
              onClick={() => choose(i)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      {step > 0 ? (
        <div className="of-quiz-nav">
          <button type="button" className="of-quiz-back" onClick={() => setStep(step - 1)}>
            Question précédente
          </button>
        </div>
      ) : null}
    </div>
  );
}
