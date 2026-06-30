// app/api/chat/route.js
// Proxy to the Sekhon brain (Python FastAPI). Keeps the brain URL server-side.
// Set SEKHON_BRAIN_URL in env (e.g. http://localhost:8000 in dev, or the Pi's
// address on your network).

export const dynamic = "force-dynamic";

const BRAIN = process.env.SEKHON_BRAIN_URL || "http://localhost:8000";

export async function POST(req) {
  try {
    const body = await req.json();
    const res = await fetch(`${BRAIN}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("brain error");
    return Response.json(await res.json());
  } catch {
    return Response.json({
      reply: "I can't reach my brain right now. Is the Sekhon server running?",
      mood: "sad", route: "chat", provider: "none", model: "none",
    });
  }
}
