// components/Nav.js
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND } from "../lib/sekhon";

const LINKS = [
  { href: "/dashboard", label: "Talk", icon: "💬" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
  { href: "/dashboard#reminders", label: "Reminders", icon: "⏰" },
  { href: "/dashboard#usage", label: "Usage", icon: "📊" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <aside
      style={{
        width: 220,
        flex: "none",
        borderRight: `1px solid ${BRAND.border}`,
        padding: "24px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        minHeight: "100vh",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24, paddingLeft: 6 }}>
        <MiniFace />
        <div>
          <div style={{ fontWeight: 600, letterSpacing: 0.5, color: BRAND.eye }}>SEKHON</div>
          <div style={{ fontSize: 11, color: BRAND.textDim }}>control panel</div>
        </div>
      </div>

      {LINKS.map((l) => {
        const active = path === l.href.split("#")[0] && (l.href.includes("#") ? false : true);
        return (
          <Link
            key={l.href}
            href={l.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 10,
              textDecoration: "none",
              fontSize: 14,
              color: active ? "#04070b" : BRAND.text,
              background: active ? BRAND.eyeDim : "transparent",
            }}
          >
            <span aria-hidden>{l.icon}</span>
            {l.label}
          </Link>
        );
      })}

      <div style={{ marginTop: "auto", fontSize: 11, color: BRAND.textDim, paddingLeft: 6 }}>
        sekhonai.com
      </div>
    </aside>
  );
}

function MiniFace() {
  return (
    <svg width="34" height="34" viewBox="0 0 240 240" aria-hidden>
      <circle cx="120" cy="120" r="116" fill="#0a1018" stroke="#11202c" strokeWidth="8" />
      <rect x="64" y="96" width="34" height="48" rx="16" fill="#39d8ff" />
      <rect x="142" y="96" width="34" height="48" rx="16" fill="#39d8ff" />
      <path d="M96 168 Q120 180 144 168" stroke="#39d8ff" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
