import { NextResponse } from "next/server";
import { getMetrics } from "@/lib/metrics-store";

/**
 * GET /api/system/metrics
 * Returns the latest metrics pushed via webhook.
 * Polled by the TopNav component every 5 seconds.
 */
export async function GET() {
  return NextResponse.json(getMetrics(), {
    headers: { "Cache-Control": "no-store" },
  });
}
