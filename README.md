# Siveva

Site public de [Siveva](https://siveva.com), studio logiciel et IA. Application Next.js, en production sur la branche `main`.

Les anciens domaines `boostaiconsulting.com` et `www.boostaiconsulting.com` redirigent vers `https://siveva.com`. `recruit.siveva.com`, `crm.boostaiconsulting.com` et le DNS e-mail ne font pas partie de ce site.

## Démarrage

Node.js 20.9 ou plus récent.

```bash
git clone https://github.com/Raph13009/siveva.git
cd siveva
npm install
npm run dev
```

Copier `.env.example` vers `.env` pour le développement local. Ne jamais committer `.env`.

## Scripts

- `npm run dev` — serveur de développement
- `npm run build` — build de production
- `npm run lint` — ESLint
- `npm start` — sert le build

Le build Next ignore les erreurs TypeScript déjà présentes (`typescript.ignoreBuildErrors`). Elles ne bloquent pas le déploiement.

## Déploiement

Un push sur `main` déploie la production du projet Vercel `code-base3` (équipe `raphs-projects-c7cb3888`). Les autres branches ouvrent un Preview Deployment.
