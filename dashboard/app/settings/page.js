// app/settings/page.js
"use client";
import { useEffect, useState } from "react";
import Nav from "../../components/Nav";
import { BRAND, DEFAULT_SETTINGS, TONES } from "../../lib/sekhon";

export default function SettingsPage() {
  const [s, setS] = useState(DEFAULT_SETTINGS);
  const [voices, setVoices] = useState([]);
  const [saved, setSaved] = useState("");
  const [loading, setLoading] = useState(true);

  // load saved settings
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => { if (data && data.id) setS({ ...DEFAULT_SETTINGS, ...data }); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // load browser voices for the picker
  useEffect(() => {
    function load() { setVoices(window.speechSynthesis.getVoices()); }
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }, []);

  function set(key, val) { setS((prev) => ({ ...prev, [key]: val })); }

  async function save() {
    setSaved("saving");
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(s),
    });
    setSaved(res.ok ? "saved" : "error");
    setTimeout(() => setSaved(""), 2000);
  }

  function testVoice() {
    const u = new SpeechSynthesisUtterance(
      s.tone === "hindi" ? "Arre namaste boss! Main Sekhon hoon."
      : s.tone === "english" ? "Hi, I'm Sekhon. This is how I sound."
      : "Hello boss! Main Sekhon hoon, your desk pet."
    );
    const v = voices.find((v) => v.name === s.voice_name);
    if (v) u.voice = v;
    u.rate = s.voice_rate; u.pitch = s.voice_pitch;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  const card = { background: BRAND.panel, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, marginBottom: 18 };
  const label = { fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: BRAND.textDim, marginBottom: 10, display: "block" };
  const inputStyle = { background: BRAND.panel2, border: `1px solid ${BRAND.borderLit}`, borderRadius: 10, padding: "10px 12px", color: BRAND.text, fontSize: 14, width: "100%" };

  return (
    <div style={{ display: "flex" }}>
      <Nav />
      <main style={{ flex: 1, padding: "32px 28px", maxWidth: 720 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 4px" }}>Settings</h1>
        <p style={{ color: BRAND.textDim, margin: "0 0 26px", fontSize: 14 }}>
          How Sekhon talks, sounds, and behaves on your desk.
        </p>

        {loading ? (
          <div style={{ color: BRAND.textDim }}>Loading…</div>
        ) : (
          <>
            {/* Identity */}
            <section style={card}>
              <span style={label}>Identity</span>
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 13, marginBottom: 6 }}>Your name (Sekhon calls you this)</div>
                <input style={inputStyle} value={s.owner_name} onChange={(e) => set("owner_name", e.target.value)} />
              </div>
            </section>

            {/* Voice — the part you asked for */}
            <section style={card}>
              <span style={label}>Voice</span>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 13, marginBottom: 6 }}>Which voice</div>
                <select style={inputStyle} value={s.voice_name} onChange={(e) => set("voice_name", e.target.value)}>
                  <option value="">Auto (prefer Indian English)</option>
                  {voices.map((v, i) => (
                    <option key={i} value={v.name}>{v.name} ({v.lang})</option>
                  ))}
                </select>
              </div>

              <div style={{ display: "flex", gap: 20, marginBottom: 16, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontSize: 13, marginBottom: 6 }}>Speed · {s.voice_rate.toFixed(2)}×</div>
                  <input type="range" min="0.6" max="1.6" step="0.02" value={s.voice_rate}
                    onChange={(e) => set("voice_rate", parseFloat(e.target.value))} style={{ width: "100%" }} />
                </div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontSize: 13, marginBottom: 6 }}>Pitch · {s.voice_pitch.toFixed(2)}</div>
                  <input type="range" min="0.5" max="1.8" step="0.05" value={s.voice_pitch}
                    onChange={(e) => set("voice_pitch", parseFloat(e.target.value))} style={{ width: "100%" }} />
                </div>
              </div>

              <button onClick={testVoice} style={{ background: BRAND.eyeDim, color: "#04070b", border: "none", borderRadius: 10, padding: "10px 16px", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
                ▶ Test voice
              </button>
            </section>

            {/* Tone */}
            <section style={card}>
              <span style={label}>Language tone</span>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {TONES.map((t) => {
                  const on = s.tone === t.id;
                  return (
                    <button key={t.id} onClick={() => set("tone", t.id)}
                      style={{ flex: 1, minWidth: 160, textAlign: "left", background: on ? BRAND.eyeDim : BRAND.panel2,
                        color: on ? "#04070b" : BRAND.text, border: `1px solid ${on ? BRAND.eye : BRAND.borderLit}`,
                        borderRadius: 10, padding: "12px 14px", cursor: "pointer" }}>
                      <div style={{ fontWeight: 600, marginBottom: 3 }}>{t.label}</div>
                      <div style={{ fontSize: 12, opacity: 0.8 }}>{t.hint}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Behaviour toggles */}
            <section style={card}>
              <span style={label}>Behaviour</span>
              <Toggle label="Sekhon speaks out loud" val={s.speaks} on={() => set("speaks", !s.speaks)} />
              <Toggle label="Wake when it sees you (camera)" val={s.presence_wake} on={() => set("presence_wake", !s.presence_wake)} />
              <Toggle label="Auto-listen after each reply" val={s.auto_listen} on={() => set("auto_listen", !s.auto_listen)} />
            </section>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <button onClick={save} style={{ background: BRAND.eye, color: "#04070b", border: "none", borderRadius: 10, padding: "12px 22px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
                Save settings
              </button>
              {saved === "saved" && <span style={{ color: "#5DCAA5", fontSize: 14 }}>✓ Saved</span>}
              {saved === "saving" && <span style={{ color: BRAND.textDim, fontSize: 14 }}>Saving…</span>}
              {saved === "error" && <span style={{ color: "#ff7a6b", fontSize: 14 }}>Couldn't save — check Supabase config</span>}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function Toggle({ label, val, on }) {
  return (
    <div onClick={on} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", cursor: "pointer", borderBottom: "1px solid #11202e" }}>
      <span style={{ fontSize: 14 }}>{label}</span>
      <span style={{ width: 42, height: 24, borderRadius: 12, background: val ? "#1a8fb0" : "#1d3340", position: "relative", transition: "background .2s", flex: "none" }}>
        <span style={{ position: "absolute", top: 3, left: val ? 21 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
      </span>
    </div>
  );
}
