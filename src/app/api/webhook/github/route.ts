import { NextRequest, NextResponse } from "next/server";
import { setLatestCommit } from "@/lib/github-store";

/**
 * POST /api/webhook/github
 * Receives GitHub push webhook events and stores the latest commit.
 * Displayed on the Dashboard as "Recent Activity".
 *
 * GitHub webhook configuration (Repo → Settings → Webhooks):
 *   Payload URL:   https://<your-domain>/api/webhook/github
 *   Content type:  application/json
 *   Events:        Just the push event
 *   Secret:        <GITHUB_WEBHOOK_SECRET>   (optional)
 */
export async function POST(req: NextRequest) {
  const event = req.headers.get("x-github-event");

  // Only care about push events
  if (event !== "push") {
    return NextResponse.json({ skipped: true, event });
  }

  const body = await req.json();

  const commits: Array<{ id: string; message: string; author: { name: string } }> =
    body.commits ?? [];

  const head = commits[0];
  if (head) {
    setLatestCommit({
      sha: head.id.slice(0, 7),
      message: head.message.split("\n")[0],
      author: head.author?.name ?? "unknown",
      repo: body.repository?.name ?? "unknown",
      pushedAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({ received: true });
}
