// lib/sekhon.js
// Shared constants: brand tokens + default settings shape.
// The Settings panel reads/writes this shape; the brain consumes it.

export const BRAND = {
  bg: "#05080d",
  panel: "#0e1420",
  panel2: "#0c141d",
  border: "#16202e",
  borderLit: "#1d3340",
  eye: "#39d8ff",
  eyeDim: "#1a8fb0",
  text: "#cfe9f2",
  textDim: "#5a7a88",
  pink: "#ff5a8a",
  amber: "#ffd23a",
};

export const DEFAULT_SETTINGS = {
  id: "main",            // single robot for now; becomes per-user later
  owner_name: "Jagjeet",
  tone: "hinglish",      // english | hinglish | hindi
  voice_name: "",        // empty = browser auto-pick
  voice_rate: 1.02,
  voice_pitch: 1.15,
  speaks: true,
  presence_wake: false,
  auto_listen: false,
  idle_sleep_seconds: 120,
  wake_word: "sekhon",
};

export const TONES = [
  { id: "english", label: "English", hint: "Clean, modern, professional" },
  { id: "hinglish", label: "Hinglish", hint: "Warm, desi, balanced (default)" },
  { id: "hindi", label: "Hindi", hint: "Full desi personality" },
];
