"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("mm_splash_done") === "1") {
      setVisible(false);
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 1250);
    const hideTimer = window.setTimeout(() => {
      sessionStorage.setItem("mm_splash_done", "1");
      setVisible(false);
    }, 1700);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        sessionStorage.setItem("mm_splash_done", "1");
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!visible) return null;

  const skip = () => {
    sessionStorage.setItem("mm_splash_done", "1");
    setFading(true);
    window.setTimeout(() => setVisible(false), 200);
  };

  return (
    <div
      role="status"
      aria-label="Loading MandiMitra"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-canvas px-6 transition-opacity duration-300 dark:bg-forest-deep ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <svg
          width="92"
          height="92"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="splash-logo"
        >
          <path
            d="M58 58V41C58 29 48 16 26 15C26 32 37 44 55 46V74L60 71V46C79 44 90 32 90 15C68 16 58 29 58 41"
            fill="#0B6B36"
            className="dark:fill-emerald-400"
          />
          <path
            d="M51 39C44 33 38 28 33 24"
            stroke="#FAF8F4"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M65 39C72 33 78 28 83 24"
            stroke="#FAF8F4"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M22 106V40L55 64V76L36 62V106H22Z" fill="#0B6B36" className="dark:fill-emerald-500" />
          <path d="M94 106V40L61 64V76L80 62V106H94Z" fill="#0B6B36" className="dark:fill-emerald-500" />
          <path d="M40 106V88L49 85V106H40Z" fill="#F59E0B" className="splash-bar splash-bar-1" />
          <path d="M53.5 106V82L62.5 79V106H53.5Z" fill="#F59E0B" className="splash-bar splash-bar-2" />
          <path d="M67 106V76L76 73V106H67Z" fill="#F59E0B" className="splash-bar splash-bar-3" />
        </svg>

        <div className="text-center">
          <div className="font-heading text-2xl font-extrabold tracking-tight text-forest dark:text-emerald-200">
            Mandi<span className="text-emerald-600 dark:text-amber-400">Mitra</span>
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted dark:text-emerald-300/75">
            Offline Mandi Intelligence
          </p>
        </div>

        <button
          type="button"
          onClick={skip}
          className="mt-2 min-h-[44px] rounded-full border border-hairline px-5 text-xs font-bold text-body transition hover:border-emerald-500 hover:text-emerald-700 dark:border-emerald-800 dark:text-emerald-200"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
