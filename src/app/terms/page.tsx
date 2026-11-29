import Link from "next/link";
import MandiMitraLogo from "@/components/MandiMitraLogo";

export const metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <div className="min-h-dvh bg-canvas px-4 py-10 text-ink dark:bg-forest-deep dark:text-emerald-50">
      <div className="mx-auto max-w-3xl rounded-2xl border border-hairline bg-white p-6 sm:p-8 dark:border-emerald-900 dark:bg-forest-deep">
        <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4 dark:border-emerald-800">
          <MandiMitraLogo size={32} showWordmark />
          <Link href="/" className="text-xs font-extrabold text-emerald-700 underline dark:text-amber-300">
            ← Back to MandiMitra
          </Link>
        </div>

        <h1 className="mt-6 font-heading text-2xl font-extrabold text-forest dark:text-white">
          Terms of Use &amp; Reference Disclaimer
        </h1>
        <p className="mt-2 text-xs text-muted dark:text-emerald-300/75">
          Last updated: 29 November 2026
        </p>

        <div className="mt-6 space-y-4 text-sm leading-6 text-body dark:text-emerald-100/90">
          <p>
            <strong>1. Open-Source &amp; Free Access:</strong> MandiMitra is provided free of charge
            with no subscriptions, paid tiers, or payment processing.
          </p>
          <p>
            <strong>2. Curated Reference Data (Not Live Feeds):</strong> All arrival scenarios,
            reference spot ranges, MSP rates, and Telangana APMC lists bundled in this offline
            version are curated informational snapshots with version dates displayed in-app. They
            are intended as pre-departure decision aids and do not replace official APMC auction
            slips or statutory grading certificates.
          </p>
          <p>
            <strong>3. Local Storage Responsibility:</strong> Because all calculation history is
            stored locally in IndexedDB, clearing browser site data or uninstalling the app removes
            your saved records. Use the JSON Export button in Settings to keep backups.
          </p>
          <p>
            <strong>4. Contact:</strong> Support inquiries:{" "}
            <a
              href="mailto:auralexstudio.ai@gmail.com"
              className="font-bold text-emerald-700 underline dark:text-amber-300"
            >
              auralexstudio.ai@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
