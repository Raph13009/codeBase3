/** Call to action under each article, by category (the form itself is the offer LeadForm). */
export const CTA_COPY: Record<string, { title: string; text: string }> = {
  "ia-souveraine": {
    title: "Une IA qui reste chez vous : parlons de votre cas",
    text: "Dites-nous quels documents et quels usages comptent. Nous revenons vers vous sous 24 h avec une première analyse.",
  },
  infrastructure: {
    title: "Quel serveur pour quels usages ? Un diagnostic gratuit",
    text: "Nombre d'utilisateurs, modèles visés, contraintes de données : nous dimensionnons avec vous, sans vendre plus que nécessaire.",
  },
  automatisation: {
    title: "Quelle tâche automatiser en premier ?",
    text: "Décrivez un processus qui vous coûte du temps. Nous vous disons ce qui est automatisable et comment.",
  },
  "developpement-logiciel": {
    title: "Un logiciel métier à construire ?",
    text: "Parlez-nous de votre besoin. Nous cadrons le périmètre, les étapes et le budget avant d'écrire une ligne de code.",
  },
  "intelligence-artificielle": {
    title: "Un projet d'IA ou d'agents ?",
    text: "Expliquez-nous votre contexte. Nous identifions les cas d'usage qui valent l'investissement.",
  },
  default: {
    title: "Parlons de votre projet",
    text: "Réponse sous 24 h, sans engagement.",
  },
};
