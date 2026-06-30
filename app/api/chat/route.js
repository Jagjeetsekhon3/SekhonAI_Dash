// app/api/chat/route.js
// Proxy to the Sekhon brain. Reports the real failure reason so we can debug.

export const dynamic = "force-dynamic";

const BRAIN = process.env.SEKHON_BRAIN_URL || "http://localhost:8000";
const ACCESS_KEY = process.env.SEKHON_ACCESS_KEY || "";

export async function POST(req) {
  let stage = "start";
  try {
    const body = await req.json();
    stage = `calling ${BRAIN}/chat`;
    const res = await fetch(`${BRAIN}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, key: ACCESS_KEY }),
      cache: "no-store",
    });
    stage = `brain responded ${res.status}`;
    if (!res.ok) {
      const txt = await res.text();
      // surface the real reason in the reply so we can see it in the UI
      return Response.json({
        reply: `Brain returned ${res.status}: ${txt.slice(0, 120)}`,
        mood: "sad", route: "debug", provider: "none", model: "none",
        _debug: { brain: BRAIN, hasKey: !!ACCESS_KEY, status: res.status },
      });
    }
    return Response.json(await res.json());
  } catch (e) {
    return Response.json({
      reply: `Proxy error at [${stage}]: ${String(e).slice(0, 120)}`,
      mood: "sad", route: "debug", provider: "none", model: "none",
      _debug: { brain: BRAIN, hasKey: !!ACCESS_KEY },
    });
  }
}
