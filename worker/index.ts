import { handleFeedbackRequest, isFeedbackFailure } from "../api/_lib/feedback";

export default {
  async fetch(request: Request): Promise<Response> {
    if (new URL(request.url).pathname !== "/api/send-email") return Response.json({ error: "Not found" }, { status: 404 });
    if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405 });

    const body: unknown = await request.json().catch(() => null);
    const result = await handleFeedbackRequest(body, request.headers.get("cf-connecting-ip") ?? "unknown");
    if (isFeedbackFailure(result)) return Response.json({ error: result.error }, { status: result.status });
    return Response.json({ success: true });
  },
};
