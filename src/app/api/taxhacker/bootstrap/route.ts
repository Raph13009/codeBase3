import { getBootstrap } from "@/taxhacker/data/bootstrap";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(getBootstrap(), {
    headers: { "cache-control": "private, no-store" },
  });
}
