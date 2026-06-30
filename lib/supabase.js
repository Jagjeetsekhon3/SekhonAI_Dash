// lib/supabase.js
// Raw fetch wrapper for Supabase — no SDK, Bearer-token auth, cache: no-store.
// Matches the project-wide pattern (same as AiCreatorFeed / FASHN / YouRanking).

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_KEY; // server-side only

function headers() {
  return {
    apikey: KEY,
    Authorization: `Bearer ${KEY}`,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };
}

// Read a single config/settings row by id.
export async function getRow(table, id) {
  const res = await fetch(`${URL}/rest/v1/${table}?id=eq.${id}&select=*`, {
    headers: headers(),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const rows = await res.json();
  return rows[0] || null;
}

// Upsert a row (insert or update on conflict of primary key `id`).
export async function upsertRow(table, row) {
  const res = await fetch(`${URL}/rest/v1/${table}`, {
    method: "POST",
    headers: { ...headers(), Prefer: "resolution=merge-duplicates,return=representation" },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const rows = await res.json();
  return rows[0] || null;
}

// List rows from a table with an optional filter querystring.
export async function listRows(table, query = "") {
  const res = await fetch(`${URL}/rest/v1/${table}?select=*${query}`, {
    headers: headers(),
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

// Delete a row by id.
export async function deleteRow(table, id) {
  const res = await fetch(`${URL}/rest/v1/${table}?id=eq.${id}`, {
    method: "DELETE",
    headers: headers(),
    cache: "no-store",
  });
  return res.ok;
}
