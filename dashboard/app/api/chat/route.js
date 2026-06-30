// app/api/chat/route.js
// Proxy to the Sekhon brain (Python FastAPI). Keeps the brain URL + access key
// server-side — the browser never sees them.
//   SEKHON_BRAIN_URL   e.g. https://sekhon.onrender.com  (or localhost in dev)
//   SEKHON_ACCESS_KEY  the gate key set on the brain

export const dynamic = "force-dynamic";

const BRAIN = process.env.SEKHON_BRAIN_URL || "http://localhost:8000";
const ACCESS_KEY = process.env.SEKHON_ACCESS_KEY || "";

export async function POST(req) {
  try {
    const body = await req.json();
    const res = await fetch(`${BRAIN}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // inject the access key server-side so the gated brain accepts the call
      body: JSON.stringify({ ...body, key: ACCESS_KEY }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error("brain error " + res.status);
    return Response.json(await res.json());
  } catch (e) {
    return Response.json({
      reply: "I can't reach my brain right now. Is the Sekhon server running?",
      mood: "sad", route: "chat", provider: "none", model: "none",
    });
  }
}
