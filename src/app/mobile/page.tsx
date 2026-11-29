"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MobilePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/#workspace");
  }, [router]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-canvas px-4 text-center text-sm font-semibold text-forest dark:bg-forest-deep dark:text-emerald-100">
      Opening MandiMitra workspace...
    </div>
  );
}
