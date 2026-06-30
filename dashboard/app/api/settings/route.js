// app/api/settings/route.js
import { getRow, upsertRow } from "../../../lib/supabase";
import { DEFAULT_SETTINGS } from "../../../lib/sekhon";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const row = await getRow("sekhon_settings", "main");
    return Response.json(row || DEFAULT_SETTINGS);
  } catch {
    // Supabase not configured yet — return defaults so the UI still works.
    return Response.json(DEFAULT_SETTINGS);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const row = { ...DEFAULT_SETTINGS, ...body, id: "main" };
    const saved = await upsertRow("sekhon_settings", row);
    if (!saved) return new Response("save failed", { status: 500 });
    return Response.json(saved);
  } catch (e) {
    return new Response("error", { status: 500 });
  }
}
