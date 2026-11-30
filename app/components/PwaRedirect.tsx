// app/components/PwaRedirect.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PwaRedirect() {
  const router = useRouter();

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in window.navigator &&
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true);

    if (isStandalone) {
      router.replace("/login");
    }
  }, [router]);

  return null;
}