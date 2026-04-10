import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/webhook/strapi
 * Called by Strapi on project create / update / delete events.
 * Revalidates the projects list and dashboard so ISR cache is cleared.
 *
 * Strapi webhook configuration (Settings → Webhooks):
 *   URL:    https://<your-domain>/api/webhook/strapi
 *   Events: entry.create, entry.update, entry.delete  (portfolio-project)
 *   Header: Authorization: Bearer <STRAPI_WEBHOOK_SECRET>
 */
export async function POST(req: NextRequest) {
  const secret = process.env.STRAPI_WEBHOOK_SECRET;
  if (secret) {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  revalidatePath("/projects");
  revalidatePath("/");

  return NextResponse.json({ revalidated: true, ts: Date.now() });
}
