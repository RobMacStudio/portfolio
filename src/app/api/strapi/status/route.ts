import { NextResponse } from "next/server";
import { getProjectsWithStatus } from "@/lib/strapi";

export const dynamic = "force-dynamic";

/** GET /api/strapi/status — live connection check, used by settings page. */
export async function GET() {
  const { status } = await getProjectsWithStatus();
  return NextResponse.json(status, {
    headers: { "Cache-Control": "no-store" },
  });
}
