// app/components/CtaButton.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface CtaButtonProps {
  href: string;
  label: string;
  location: string;
  className?: string;
}

export default function CtaButton({
  href,
  label,
  location,
  className = "",
}: CtaButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const supabase = createClient();
      await supabase.from("cta_clicks").insert({
        label,
        location,
      });
    } catch (error) {
      console.error("Gagal mencatat klik CTA:", error);
    } finally {
      router.push(href);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      className={`cursor-pointer transition disabled:opacity-70 ${className}`}
    >
      {isLoading ? "Memuat..." : label}
    </button>
  );
}