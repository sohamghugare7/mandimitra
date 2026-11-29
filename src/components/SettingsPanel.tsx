"use client";

import { useEffect, useRef, useState } from "react";

import {
  exportLocalData,
  importLocalData,
  resetAllLocalData,
} from "@/lib/db";

export default function SettingsPanel({
  theme,
  onThemeChange,
  historyCount,
  onHistoryMutated,
}: {
  theme: "light" | "dark";
  onThemeChange: (next: "light" | "dark") => void;
  historyCount: number;
  onHistoryMutated: () => void;
}) {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [swReady, setSwReady] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOnline(navigator.onLine);
    const onUp = () => setIsOnline(true);
    const onDown = () => setIsOnline(false);
    window.addEventListener("online", onUp);
    window.addEventListener("offline", onDown);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        setSwReady(Boolean(reg));
      });
    }
    return () => {
      window.removeEventListener("online", onUp);
      window.removeEventListener("offline", onDown);
    };
  }, []);

  const handleExport = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const payload = await exportLocalData();
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mandimitra-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatusMsg(`Exported ${payload.calculations.length} saved record(s) to JSON.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Export failed.");
    }
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    setStatusMsg(null);
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const { importedCount } = await importLocalData(text);
      onHistoryMutated();
      setStatusMsg(`Restored ${importedCount} record(s) into local IndexedDB.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Import failed.");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleReset = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await resetAllLocalData();
      onHistoryMutated();
      setConfirmReset(false);
      setStatusMsg("All local IndexedDB calculations and preferences were cleared.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Reset failed.");
    }
  };

  return (
    <section
      id="settings"
      className="workspace-card p-5 sm:p-6 dark:border-emerald-900 dark:bg-forest-deep"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
            Local Device Settings
          </p>
          <h3 className="mt-1 card-heading text-forest dark:text-white">
            Offline Storage, Theme &amp; Backup
          </h3>
        </div>
        <span className="numeric rounded-full border border-hairline bg-canvas px-3 py-1 text-xs font-bold text-forest dark:border-emerald-800 dark:bg-forest dark:text-emerald-200">
          v2.0.0 · Local-Only
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-hairline bg-canvas p-4 dark:border-emerald-800 dark:bg-forest/40">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted dark:text-emerald-300/75">
            Appearance
          </p>
          <p className="mt-1 text-sm font-bold text-ink dark:text-white">
            {theme === "light" ? "Light Mode (Default)" : "Dark Mode"}
          </p>
          <button
            type="button"
            onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}
            className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-hairline bg-white px-4 text-xs font-extrabold text-forest transition hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
          >
            Switch to {theme === "light" ? "Dark" : "Light"} Theme
          </button>
        </div>

        <div className="rounded-xl border border-hairline bg-canvas p-4 dark:border-emerald-800 dark:bg-forest/40">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted dark:text-emerald-300/75">
            Offline &amp; Database Status
          </p>
          <p className="mt-1 text-sm font-bold text-ink dark:text-white">
            Network: {isOnline ? "Online" : "Offline (Local Mode)"}
          </p>
          <p className="mt-1 text-xs text-muted dark:text-emerald-200/75">
            PWA Cache: {swReady ? "Active" : "Caching on first load"} · IndexedDB records:{" "}
            <strong className="numeric">{historyCount}</strong>
          </p>
        </div>

        <div className="rounded-xl border border-hairline bg-canvas p-4 dark:border-emerald-800 dark:bg-forest/40">
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted dark:text-emerald-300/75">
            Backup &amp; Restore (JSON)
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-emerald-600 px-3 text-xs font-extrabold text-white transition hover:bg-emerald-700"
            >
              Export JSON
            </button>
            <label className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-hairline bg-white px-3 text-xs font-extrabold text-forest transition hover:border-emerald-500 dark:border-emerald-700 dark:bg-forest dark:text-emerald-100">
              Import JSON
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImport}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-amber-500/40 bg-turmeric-soft p-4 text-xs leading-5 text-body dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-100">
        <p className="font-bold text-turmeric-hover dark:text-amber-300">
          Storage Notice &amp; Reset
        </p>
        <p className="mt-1">
          All history is stored locally on this device in IndexedDB with zero cloud sync. Clearing browser
          site data or uninstalling the app permanently erases local records—export a JSON backup first.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-danger/40 bg-white px-4 text-xs font-extrabold text-danger transition hover:bg-red-50 dark:bg-transparent"
            >
              Reset Local Data
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-danger px-4 text-xs font-extrabold text-white"
              >
                Confirm Permanent Erase
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-hairline bg-white px-4 text-xs font-bold text-body dark:border-emerald-700 dark:bg-forest dark:text-emerald-100"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-hairline bg-canvas p-4 text-xs leading-5 text-body dark:border-emerald-800 dark:bg-forest/40 dark:text-emerald-200">
        <p className="font-bold text-forest dark:text-emerald-100">
          Mobile App Downloads &amp; PWA Install
        </p>
        <p className="mt-1">
          <strong>Android APK:</strong>{" "}
          <a
            href="https://github.com/sohamghugare7/mandimitra/releases/download/v2.0.0/MandiMitra-Android.apk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-emerald-700 underline dark:text-amber-300"
          >
            Download MandiMitra-Android.apk (v2.0.0)
          </a>{" "}
          or use Chrome Menu (⋮) → <em>Install app</em>.
        </p>
        <p className="mt-1">
          <strong>iPhone / iPad (Safari):</strong> Open in Safari, tap the <em>Share</em> icon, and select{" "}
          <em>Add to Home Screen</em>. Native App Store / TestFlight distribution requires macOS, Xcode,
          and Apple Developer signing, which are not used in this open-source web release.
        </p>
      </div>

      {statusMsg ? (
        <p role="status" className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-profit dark:bg-emerald-950 dark:text-emerald-300">
          {statusMsg}
        </p>
      ) : null}
      {errorMsg ? (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-danger dark:bg-red-950 dark:text-red-300">
          {errorMsg}
        </p>
      ) : null}
    </section>
  );
}
