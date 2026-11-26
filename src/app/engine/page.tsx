import type { Metadata } from "next";

import MandiEngine from "@/components/MandiEngine";

export const metadata: Metadata = {
  title: "MandiMitra Decision Engine",
  description:
    "Pre-departure mandi decision workspace: arrival risk, moisture deduction audit, and net earnings comparison.",
};

export default function EnginePage() {
  return <MandiEngine mode="desktop" />;
}
