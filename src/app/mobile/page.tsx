import type { Metadata } from "next";

import MandiEngine from "@/components/MandiEngine";

export const metadata: Metadata = {
  title: "Mobile Workspace",
  description:
    "Thumb-friendly pre-departure mandi decision app for Nizamabad farmers in English, Telugu, and Hindi.",
};

export default function MobilePage() {
  return <MandiEngine mode="mobile" />;
}
