"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import MandiEngine from "@/components/MandiEngine";
import MandiMitraLogo from "@/components/MandiMitraLogo";
import { FinePointerCursor, Reveal, ScrollProgressBar } from "@/components/ScrollEffects";
import SettingsPanel from "@/components/SettingsPanel";
import { MandiMitraHeroShaderLayer } from "@/components/ShaderArt";
import SplashScreen from "@/components/SplashScreen";
import { getSetting, setSetting } from "@/lib/db";
import { decimal, inr, num } from "@/lib/format";
import { LANGUAGES, LANGUAGE_LABELS, type Lang } from "@/lib/lang";

const GITHUB_REPO_URL = "https://github.com/sohamghugare7/mandimitra";
const ANDROID_APK_URL =
  "https://github.com/sohamghugare7/mandimitra/releases/download/v2.0.0/MandiMitra-Android.apk";
const RELEASE_NOTES_URL =
  "https://github.com/sohamghugare7/mandimitra/releases/tag/v2.0.0";

export default function MandiApp() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [historyCount, setHistoryCount] = useState(0);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);
  const [preview, setPreview] = useState({
    cropName: "Turmeric Finger",
    bags: 15,
    moisture: 13.5,
    winnerName: "Nizamabad APMC",
    winnerNet: 114480,
    protectedRupees: 3300,
    traffic: "safe",
  });

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
    void Promise.all([
      getSetting<"light" | "dark">("theme", "light"),
      getSetting<Lang>("lang", "en"),
    ]).then(([savedTheme, savedLang]) => {
      setTheme(savedTheme);
      setLang(savedLang);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    });
  }, []);

  const handleThemeChange = (next: "light" | "dark") => {
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    void setSetting("theme", next);
  };

  const handleLangChange = (next: Lang) => {
    setLang(next);
    void setSetting("lang", next);
  };

  const handlePreviewUpdate = useCallback(
    (next: {
      cropName: string;
      bags: number;
      moisture: number;
      winnerName: string;
      winnerNet: number;
      protectedRupees: number;
      traffic: string;
    }) => {
      setPreview(next);
    },
    [],
  );

  return (
    <div className="min-h-dvh bg-canvas text-ink transition-colors dark:bg-forest-deep dark:text-emerald-50">
      <SplashScreen />
      <ScrollProgressBar />
      <FinePointerCursor />

      {/* Header: Logo left, Nav centered, GitHub Star + Open App right */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-white/85 backdrop-blur-md dark:border-emerald-900 dark:bg-forest-deep/90">
        <div className="shell flex min-h-[64px] items-center justify-between gap-3 py-2">
          <Link href="/" className="shrink-0 focus-visible:outline-none">
            <MandiMitraLogo size={36} showWordmark />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-bold text-body lg:flex dark:text-emerald-200"
          >
            <a href="#workflow" className="hover:text-emerald-600 dark:hover:text-amber-400">
              4-Step Flow
            </a>
            <a href="#workspace" className="hover:text-emerald-600 dark:hover:text-amber-400">
              Calculator
            </a>
            <a href="#history" className="hover:text-emerald-600 dark:hover:text-amber-400">
              History
            </a>
            <a href="#settings" className="hover:text-emerald-600 dark:hover:text-amber-400">
              Settings
            </a>
            <a href="#download" className="hover:text-emerald-600 dark:hover:text-amber-400">
              Download
            </a>
            <a href="#about" className="hover:text-emerald-600 dark:hover:text-amber-400">
              About
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-hairline bg-canvas p-0.5 dark:border-emerald-800 dark:bg-forest">
              {LANGUAGES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLangChange(code)}
                  className={`min-h-[36px] min-w-[36px] rounded-lg px-2 text-[11px] font-extrabold transition ${
                    lang === code
                      ? "bg-emerald-600 text-white"
                      : "text-body hover:text-emerald-700 dark:text-emerald-200"
                  }`}
                >
                  {code === "en" ? "EN" : code === "te" ? "తె" : "हि"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleThemeChange(theme === "light" ? "dark" : "light")}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-hairline bg-white px-3 text-xs font-extrabold text-forest transition hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-amber-300"
            >
              {theme === "light" ? "Dark" : "Light"}
            </button>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center justify-center rounded-xl border border-hairline bg-white px-3.5 text-xs font-extrabold text-forest transition hover:border-emerald-500 sm:inline-flex dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
            >
              Star on GitHub
            </a>

            <a
              href="#workspace"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-600 px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Open App
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section: Preserved local hero-turmeric.jpg + Transparent ShaderArt Overlay + Text above */}
      <section className="relative isolate overflow-hidden bg-forest-deep text-white">
        <img
          src="/brand/hero-turmeric.jpg"
          alt="Nizamabad farmland background"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-gradient-to-b from-forest-deep/75 via-forest-deep/55 to-forest-deep/90"
        />
        <MandiMitraHeroShaderLayer />

        <div className="shell relative z-10 py-14 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-bold tracking-wide text-emerald-200 backdrop-blur-sm">
              Free · Open Source · Offline-First · No AI
            </span>

            <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Know your clean cash before loading the tractor.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-emerald-100/90 sm:text-lg">
              MandiMitra helps Telangana turmeric and paddy farmers check yard inflow risk, audit
              12% statutory moisture rules against trader cuts, and compare net take-home cash
              across mandis and FPOs—completely offline.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#workspace"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-500 px-6 text-sm font-extrabold text-forest-deep shadow-sm transition hover:bg-amber-400"
              >
                Open Offline Calculator
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Star on GitHub
              </a>
            </div>
          </div>

          {/* Genuine App Preview Card below Hero Action */}
          <div className="mt-10 rounded-2xl border border-white/20 bg-white/95 p-4 text-ink shadow-xl backdrop-blur-md sm:p-6 dark:border-emerald-800 dark:bg-forest-deep/95 dark:text-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 dark:border-emerald-800">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-forest dark:text-emerald-300">
                  Interactive Calculator Preview
                </span>
              </div>
              <span className="numeric text-xs font-bold text-muted dark:text-emerald-200/80">
                {preview.cropName} · {num(preview.bags)} bags · {decimal(preview.moisture)}% moisture
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted dark:text-emerald-300/75">
                  Best Net Destination
                </p>
                <p className="mt-1 text-base font-extrabold text-forest dark:text-white">
                  {preview.winnerName}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted dark:text-emerald-300/75">
                  Estimated Net Take-Home
                </p>
                <p className="numeric mt-1 text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                  {inr(preview.winnerNet)}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted dark:text-emerald-300/75">
                  Protected vs Trader Cut
                </p>
                <p className="numeric mt-1 text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                  {inr(preview.protectedRupees)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="shell space-y-12 py-10 sm:py-14">
        {/* 4-Step Story Section */}
        <Reveal>
          <section id="workflow" className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                Product-Led Workflow
              </p>
              <h2 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-forest sm:text-3xl dark:text-white">
                Four deterministic steps before you pay tractor rent
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Market Advisory",
                  body: "Check normal vs glut arrival pressure (4,600 to 12,800 bags) for Turmeric Finger, Bulb, or Paddy Grade-A.",
                },
                {
                  step: "02",
                  title: "Moisture Audit",
                  body: "Compare statutory 12%–14% limits and physical Snap Test cues against arbitrary 3–5 kg trader cuts.",
                },
                {
                  step: "03",
                  title: "Net Profit Compare",
                  body: "Subtract vehicle freight, hamali (₹25/bag), and cuts across Nizamabad APMC, Armoor, and Pallikonda FPO.",
                },
                {
                  step: "04",
                  title: "Offline Directory & History",
                  body: "Browse 206 bundled Telangana markets and save every pre-departure calculation locally in IndexedDB.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-hairline bg-white p-5 shadow-sm dark:border-emerald-900 dark:bg-forest-deep"
                >
                  <span className="numeric inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-extrabold text-forest dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-body dark:text-emerald-200/80">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Main Consolidated 4-Step Workspace + History */}
        <MandiEngine
          lang={lang}
          onHistoryCountChange={setHistoryCount}
          historyRefreshKey={historyRefreshKey}
          onPreviewUpdate={handlePreviewUpdate}
        />

        {/* Local Settings, Backup & Mobile Install Guide */}
        <Reveal>
          <SettingsPanel
            theme={theme}
            onThemeChange={handleThemeChange}
            historyCount={historyCount}
            onHistoryMutated={() => setHistoryRefreshKey((k) => k + 1)}
          />
        </Reveal>

        {/* Approved Exhibition Posters (2 Selected Visuals) */}
        <Reveal>
          <section className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                Visual Overview
              </p>
              <h2 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-forest sm:text-3xl dark:text-white">
                How MandiMitra protects farmer earnings
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm dark:border-emerald-900 dark:bg-forest-deep">
                <img
                  src="/posters/poster-02-solution.jpg"
                  alt="MandiMitra 4-step workflow poster showing Market Advisory, 12% Moisture Audit, Net Profit Compare, and Offline Directory"
                  className="h-auto w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-semibold text-body dark:text-emerald-200/80">
                  4-Step Offline Workflow — Zero-typing advisory before loading the tractor.
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm dark:border-emerald-900 dark:bg-forest-deep">
                <img
                  src="/posters/poster-03-evidence.jpg"
                  alt="MandiMitra verified rupee math comparison showing ₹1,14,480 net cash vs ₹1,05,000 typical trader cut"
                  className="h-auto w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-semibold text-body dark:text-emerald-200/80">
                  Verified Deterministic Math — Statutory 12% moisture baseline vs arbitrary cuts.
                </figcaption>
              </figure>
            </div>
          </section>
        </Reveal>

        {/* Mobile Apps & Offline PWA Download Section */}
        <Reveal>
          <section
            id="download"
            className="workspace-card p-6 sm:p-8 dark:border-emerald-900 dark:bg-forest-deep"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                  Native Mobile &amp; PWA Releases
                </p>
                <h2 className="mt-1 font-heading text-2xl font-extrabold text-forest dark:text-white">
                  Download MandiMitra v2.0.0
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-body dark:text-emerald-200/85">
                  Install the standalone Android app for offline first launch, or install the
                  Progressive Web App on iOS Safari and desktop browsers.
                </p>
              </div>
              <a
                href={RELEASE_NOTES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-hairline bg-canvas px-4 text-xs font-extrabold text-forest hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
              >
                Release Notes (v2.0.0)
              </a>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/40 bg-emerald-50/40 p-5 dark:border-emerald-700 dark:bg-forest/50">
                <div>
                  <span className="inline-block rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold text-white">
                    ANDROID APK · SIGNED RELEASE
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-extrabold text-forest dark:text-white">
                    Download for Android
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-body dark:text-emerald-200/85">
                    Self-contained Capacitor APK with all datasets, icons, and IndexedDB storage
                    bundled inside. Works offline from first launch.
                  </p>
                  <p className="numeric mt-2 text-xs text-muted dark:text-emerald-300/75">
                    Compatibility: Android 8.0+ · Artifact: MandiMitra-Android.apk
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={ANDROID_APK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-600 px-5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-700"
                  >
                    Download MandiMitra-Android.apk
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-5 dark:border-emerald-800 dark:bg-forest/40">
                <div>
                  <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-extrabold text-turmeric-hover dark:text-amber-300">
                    iOS · PWA INSTALLABLE (NATIVE IPA BLOCKED)
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-extrabold text-forest dark:text-white">
                    Install on iPhone &amp; iPad
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-body dark:text-emerald-200/85">
                    Signed native iOS <code>.ipa</code> distribution requires Apple Developer
                    signing and TestFlight/App Store provisioning, which is not yet configured.
                    Install the full offline PWA directly in Safari:
                  </p>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs leading-5 text-body dark:text-emerald-200/80">
                    <li>Open <strong>mandimitra-opal.vercel.app</strong> in iOS Safari.</li>
                    <li>Tap the <strong>Share</strong> icon and choose <strong>Add to Home Screen</strong>.</li>
                    <li>Launch from your Home Screen — works offline after first load.</li>
                  </ol>
                </div>
                <div className="mt-4">
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-hairline bg-white px-4 text-xs font-extrabold text-forest hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
                  >
                    View iOS Source &amp; GitHub
                  </a>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* About & Founder Section (Public Professional Info Only) */}
        <Reveal>
          <section
            id="about"
            className="workspace-card p-6 sm:p-8 dark:border-emerald-900 dark:bg-forest-deep"
          >
            <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                  About &amp; Open-Source Builder
                </p>
                <h2 className="mt-1 font-heading text-2xl font-extrabold text-forest dark:text-white">
                  Built by Soham Ghugare
                </h2>
                <p className="mt-3 text-sm leading-6 text-body dark:text-emerald-200/85">
                  MandiMitra is an independent, open-source, offline-first agricultural decision
                  tool designed for smallholder farmers in Telangana and across India. It contains
                  zero advertisements, zero subscriptions, zero cloud tracking, and zero AI
                  guesswork—just transparent math stored locally on the user&apos;s device.
                </p>
                <p className="mt-3 text-xs text-muted dark:text-emerald-300/75">
                  Support &amp; Collaboration:{" "}
                  <a
                    href="mailto:auralexstudio.ai@gmail.com"
                    className="font-bold text-emerald-700 underline dark:text-amber-300"
                  >
                    auralexstudio.ai@gmail.com
                  </a>
                </p>
              </div>

              <div className="flex flex-col justify-center gap-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted dark:text-emerald-300/75">
                  Public Profiles &amp; Code
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-emerald-600 px-4 text-xs font-extrabold text-white hover:bg-emerald-700"
                  >
                    GitHub Repository
                  </a>
                  <a
                    href="https://www.youtube.com/@sohamghugare7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-hairline bg-canvas px-4 text-xs font-bold text-forest hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
                  >
                    YouTube
                  </a>
                  <a
                    href="https://www.instagram.com/sohammm.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-hairline bg-canvas px-4 text-xs font-bold text-forest hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.linkedin.com/in/soham-ghugare-593811407/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-hairline bg-canvas px-4 text-xs font-bold text-forest hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <footer className="border-t border-hairline bg-white py-8 text-xs text-muted dark:border-emerald-900 dark:bg-forest-deep dark:text-emerald-200/70">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MandiMitraLogo size={26} />
            <span>
              MandiMitra · Free &amp; Open Source · Languages:{" "}
              {LANGUAGES.map((l) => LANGUAGE_LABELS[l]).join(" · ")}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-bold">
            <a href="#about" className="hover:text-forest dark:hover:text-white">
              About
            </a>
            <Link href="/privacy" className="hover:text-forest dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-forest dark:hover:text-white">
              Terms of Use
            </Link>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-forest dark:hover:text-white"
            >
              Star on GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
