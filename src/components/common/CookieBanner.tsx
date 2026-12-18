"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "its_cookie_consent_v2";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage errors
    }

    const onOpenSettings = () => setVisible(true);
    window.addEventListener("its-open-cookie-settings", onOpenSettings);
    return () => window.removeEventListener("its-open-cookie-settings", onOpenSettings);
  }, []);

  const handleChoice = (choice: "all" | "essential") => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, timestamp: new Date().toISOString() })
      );
      window.dispatchEvent(new CustomEvent("its-cookie-consent-updated"));
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-50 bg-[#0d1618]/95 backdrop-blur-md text-white border border-white/15 rounded-xl p-5 shadow-2xl"
    >
      <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#54c4cb] font-semibold mb-2">
        Cookie &amp; Privacy Notice
      </p>
      <p className="text-xs text-slate-300 leading-relaxed mb-4">
        We use essential cookies to run this site. With your permission, we&apos;d also use Google
        Analytics cookies to see which pages are most useful. Nothing optional runs until you
        choose. Read our{" "}
        <Link href="/privacy-policy#cookies" className="text-[#54c4cb] underline hover:text-white">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => handleChoice("all")}
          className="px-4 py-2 bg-[#00747a] hover:bg-[#008c93] text-white text-[11px] font-mono font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
        >
          Accept All
        </button>
        <button
          onClick={() => handleChoice("essential")}
          className="px-4 py-2 border border-white/20 hover:border-white/40 text-slate-200 text-[11px] font-mono font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
