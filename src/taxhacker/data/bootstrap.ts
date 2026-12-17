import { getSeed } from "./seed";
import type { Bootstrap } from "./types";

export function llmAvailable() {
  return Boolean(process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY);
}

export function apifyAvailable() {
  return Boolean(process.env.APIFY_TOKEN || process.env.APIFY_API_TOKEN);
}

export function getBootstrap(): Bootstrap {
  const seed = getSeed();
  return {
    ...seed,
    generatedAt: new Date().toISOString(),
    settings: {
      ...seed.settings,
      llmEnabled: llmAvailable(),
      llmProvider: process.env.OPENAI_API_KEY
        ? "openai"
        : process.env.ANTHROPIC_API_KEY
          ? "anthropic"
          : "none",
      apifyEnabled: apifyAvailable(),
    },
    capabilities: {
      llm: llmAvailable(),
      apify: apifyAvailable(),
      persistence: "memory",
    },
  };
}
