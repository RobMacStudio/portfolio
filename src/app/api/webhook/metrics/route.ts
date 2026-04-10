import { NextRequest, NextResponse } from "next/server";
import { setMetrics } from "@/lib/metrics-store";

/**
 * POST /api/webhook/metrics
 *
 * Accepts a JSON payload from any monitoring agent (e.g. a cron on the server,
 * a Prometheus exporter, or a simple shell script using curl):
 *
 *   curl -X POST https://your-site/api/webhook/metrics \
 *        -H "Content-Type: application/json" \
 *        -H "Authorization: Bearer <WEBHOOK_SECRET>" \
 *        -d '{"cpu":23.5,"ram":62.1,"ramUsedGb":4.97,"ramTotalGb":8}'
 *
 * Optional bearer-token guard — set WEBHOOK_SECRET in .env.local.
 * If the env var is not set the endpoint is open (fine for local dev).
 */
export async function POST(req: NextRequest) {
  const secret = process.env.WEBHOOK_SECRET;
  if (secret) {
    const auth = req.headers.get("authorization") ?? "";
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const cpu = typeof body.cpu === "number" ? Math.min(100, Math.max(0, body.cpu)) : undefined;
  const ram = typeof body.ram === "number" ? Math.min(100, Math.max(0, body.ram)) : undefined;
  const ramUsedGb = typeof body.ramUsedGb === "number" ? body.ramUsedGb : undefined;
  const ramTotalGb = typeof body.ramTotalGb === "number" ? body.ramTotalGb : undefined;

  if (cpu === undefined && ram === undefined) {
    return NextResponse.json(
      { error: "Payload must include at least cpu or ram" },
      { status: 400 }
    );
  }

  setMetrics({
    ...(cpu !== undefined && { cpu }),
    ...(ram !== undefined && { ram }),
    ...(ramUsedGb !== undefined && { ramUsedGb }),
    ...(ramTotalGb !== undefined && { ramTotalGb }),
  });

  return NextResponse.json({ ok: true });
}
