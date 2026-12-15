export const TH_BASE = "/taxhacker";

export function thHref(path = ""): string {
  if (!path || path === "/") return TH_BASE;
  return `${TH_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}
