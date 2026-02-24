"use client";

import { useState } from "react";
import Calculator from "@/components/Calculator";
import { t, Lang } from "@/lib/i18n";

export default function Home() {
  const [lang, setLang] = useState<Lang>("tr");
  const tx = t[lang];

  return (
    <main className="min-h-screen px-4 py-12 sm:py-20" style={{ background: "#0a0a0f" }}>
      {/* Arka plan efektleri */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
          style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-15"
          style={{ background: "radial-gradient(circle, #0891b2, transparent)" }} />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Dil Seçici */}
        <div className="flex justify-end mb-6">
          <div className="flex rounded-xl overflow-hidden border border-white/10" style={{ background: "rgba(255,255,255,0.04)" }}>
            {(["tr", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-2 text-sm font-bold transition-all duration-200 ${
                  lang === l
                    ? "text-white"
                    : "text-white/30 hover:text-white/60"
                }`}
                style={lang === l ? { background: "linear-gradient(to right, #7c3aed, #0891b2)" } : {}}
              >
                {l === "tr" ? "🇹🇷 TR" : "🇬🇧 EN"}
              </button>
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border"
            style={{ background: "rgba(124,58,237,0.1)", borderColor: "rgba(124,58,237,0.3)", color: "#a78bfa" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            {tx.badge}
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            {tx.heroTitle1}{" "}
            <span style={{
              background: "linear-gradient(to right, #a78bfa, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              {tx.heroTitle2}
            </span>
          </h1>

          <p className="text-lg text-white opacity-50 max-w-md mx-auto leading-relaxed">
            {tx.heroDesc}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[
            { value: tx.stat1Val, label: tx.stat1Label },
            { value: tx.stat2Val, label: tx.stat2Label },
            { value: tx.stat3Val, label: tx.stat3Label },
          ].map(({ value, label }) => (
            <div key={label} className="text-center py-4 rounded-2xl border"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}>
              <div className="text-lg font-black text-white">{value}</div>
              <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Hesaplayıcı */}
        <Calculator lang={lang} />

        {/* Alt bilgi */}
        <div className="text-center mt-12">
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.25)" }}>
            {tx.disclaimer}
          </p>
        </div>
      </div>
    </main>
  );
}
