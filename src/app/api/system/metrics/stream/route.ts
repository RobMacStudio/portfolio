import { getMetrics } from "@/lib/metrics-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/system/metrics/stream
 * Server-Sent Events stream — pushes live metrics every 5 seconds.
 * Clients connect once and receive continuous updates without polling.
 */
export function GET() {
  const encoder = new TextEncoder();
  let intervalId: ReturnType<typeof setInterval>;

  const stream = new ReadableStream({
    start(controller) {
      function send() {
        const payload = `data: ${JSON.stringify(getMetrics())}\n\n`;
        controller.enqueue(encoder.encode(payload));
      }
      // Push immediately, then every 5 s
      send();
      intervalId = setInterval(send, 5000);
    },
    cancel() {
      clearInterval(intervalId);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      // Disable Nginx/proxy buffering so events reach the browser immediately
      "X-Accel-Buffering": "no",
    },
  });
}
