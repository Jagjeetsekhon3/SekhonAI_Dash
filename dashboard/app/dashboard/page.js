// app/dashboard/page.js
"use client";
import { useState, useRef, useEffect } from "react";
import Nav from "../../components/Nav";
import { BRAND } from "../../lib/sekhon";

export default function Dashboard() {
  const [messages, setMessages] = useState([
    { role: "sekhon", text: "Hey boss! Main ready hoon. Kya plan hai?", mood: "happy" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setMessages((m) => [...m, { role: "you", text }]);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "sekhon", text: data.reply, mood: data.mood }]);
    } catch {
      setMessages((m) => [...m, { role: "sekhon", text: "Connection issue, boss.", mood: "sad" }]);
    }
    setBusy(false);
  }

  const card = { background: BRAND.panel, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20 };

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <main style={{ flex: 1, padding: "32px 28px", maxWidth: 760 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 20px" }}>Talk to Sekhon</h1>

        <section style={{ ...card, padding: 0, overflow: "hidden", marginBottom: 24 }}>
          <div style={{ height: 380, overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 12 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.role === "you" ? "flex-end" : "flex-start", maxWidth: "80%" }}>
                <div style={{
                  background: m.role === "you" ? BRAND.eyeDim : BRAND.panel2,
                  color: m.role === "you" ? "#04070b" : BRAND.text,
                  borderRadius: 12, padding: "10px 14px", fontSize: 14, lineHeight: 1.5,
                }}>
                  {m.text}
                </div>
                {m.mood && (
                  <div style={{ fontSize: 10, color: BRAND.textDim, marginTop: 3, textTransform: "uppercase", letterSpacing: 1 }}>
                    {m.mood}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div style={{ display: "flex", gap: 8, padding: 14, borderTop: `1px solid ${BRAND.border}` }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Talk to Sekhon..."
              style={{ flex: 1, background: BRAND.panel2, border: `1px solid ${BRAND.borderLit}`, borderRadius: 10, padding: "11px 14px", color: BRAND.text, fontSize: 14 }}
            />
            <button onClick={send} disabled={busy}
              style={{ background: BRAND.eye, color: "#04070b", border: "none", borderRadius: 10, padding: "0 20px", fontWeight: 600, cursor: busy ? "default" : "pointer", opacity: busy ? 0.5 : 1 }}>
              {busy ? "…" : "Send"}
            </button>
          </div>
        </section>

        <div id="reminders" style={{ ...card, marginBottom: 18 }}>
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: BRAND.textDim, marginBottom: 10 }}>Reminders</div>
          <p style={{ color: BRAND.textDim, fontSize: 14, margin: 0 }}>
            No reminders yet. Tell Sekhon "remind me at 4pm to call the client" and they'll show up here. (Wiring up in the Features step.)
          </p>
        </div>

        <div id="usage" style={card}>
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: BRAND.textDim, marginBottom: 10 }}>Usage & cost</div>
          <p style={{ color: BRAND.textDim, fontSize: 14, margin: 0 }}>
            API usage and monthly cost tracking will appear here once we log calls to Supabase.
          </p>
        </div>
      </main>
    </div>
  );
}
