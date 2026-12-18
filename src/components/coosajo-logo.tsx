import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface CoosajoLogoProps {
  variant?: "compact" | "full";
  className?: string;
}

export function CoosajoLogo({
  variant = "compact",
  className,
}: CoosajoLogoProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center select-none dark:rounded-xl dark:bg-white/95 dark:px-2.5 dark:py-1",
        className
      )}
    >
      <Image
        src="/images/coosajo-logo.png"
        alt="COOSAJO R.L. es MICOOPE"
        width={variant === "full" ? 230 : 175}
        height={variant === "full" ? 48 : 36}
        className={cn(
          "w-auto object-contain",
          variant === "full" ? "h-11 sm:h-12" : "h-8 sm:h-9"
        )}
        priority
      />
    </div>
  );
}
