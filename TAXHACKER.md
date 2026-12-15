# TaxHacker POC

English tax-intelligence copilot mounted at `/taxhacker` on the BoostAI Consulting site. The agency homepage is unchanged.

Demo mode is the default. There is no database. Sample data lives in `src/taxhacker/data/` and session clicks (uploads, agent runs, toggles) stay in `sessionStorage`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000/taxhacker](http://localhost:3000/taxhacker).

## 3-minute demo

1. Overview — Nordlys SAS sample ledger.
2. Run **Hacker**, then **Inspector**, then **CFO**. Each returns structured JSON.
3. Tax Frontier — euros vs audit risk.
4. Knowledge explorer — try “Is CIR compatible with expired JEI?”
5. Marketplace — drop a CSV (real, session only). Other connectors stay **Demo**.
6. Automations — Monday 08:00 Europe/Paris.

Nothing in the product is tax advice. Agents refuse concealment, fake invoices, and PE workarounds.

## Optional credentials

Copy `.env.example`. Demo works with every TaxHacker variable empty.

| Variable | Effect if set |
| --- | --- |
| `OPENAI_API_KEY` | Agent run may rewrite the mock JSON via OpenAI. Falls back to mock on error. |
| `ANTHROPIC_API_KEY` | Flagged as available; OpenAI is the only wired rewrite today. |
| `TAXHACKER_LLM_MODEL` | OpenAI model id (default `gpt-4o-mini`). |
| `APIFY_TOKEN` / `APIFY_API_TOKEN` | Flagged in Settings. Not used for scraping in this POC. |

## Layout

| Path | What |
| --- | --- |
| `src/app/(taxhacker)/` | Isolated root layout (no marketing CSS) |
| `src/app/(taxhacker)/taxhacker/` | App routes |
| `src/app/api/taxhacker/` | Bootstrap, agent run, knowledge, upload |
| `src/taxhacker/` | Types, seed, UI |

Subdomain `taxhacker.boostaiconsulting.com` is rewritten to `/taxhacker` in `src/middleware.ts`.
