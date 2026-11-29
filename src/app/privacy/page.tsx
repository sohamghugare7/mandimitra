import Link from "next/link";
import MandiMitraLogo from "@/components/MandiMitraLogo";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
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
          Privacy Policy (Local-Only Architecture)
        </h1>
        <p className="mt-2 text-xs text-muted dark:text-emerald-300/75">
          Last updated: 29 November 2026
        </p>

        <div className="mt-6 space-y-4 text-sm leading-6 text-body dark:text-emerald-100/90">
          <p>
            <strong>1. Zero Cloud Collection:</strong> MandiMitra runs entirely inside your web
            browser or installed PWA. We do not operate user accounts, login systems, remote
            databases, advertising trackers, or analytics SDKs.
          </p>
          <p>
            <strong>2. Local IndexedDB Storage:</strong> When you save a pre-departure calculation
            or change your theme/language preference, that record is stored strictly on your own
            device inside browser IndexedDB (<code>mandimitra-db</code>). You can export, import,
            or permanently erase this data anytime in Settings.
          </p>
          <p>
            <strong>3. Indian Regulatory Context (General Guidance):</strong> Because MandiMitra
            does not collect, process, or transmit personal data to external servers or data
            fiduciaries, no personal data leaves your device. This notice is general operational
            documentation in alignment with the principles of India&apos;s Digital Personal Data
            Protection (DPDP) Act, 2023 and Information Technology Act, 2000, and does not
            constitute formal legal counsel.
          </p>
          <p>
            <strong>4. Contact:</strong> Questions or privacy inquiries may be sent to{" "}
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
