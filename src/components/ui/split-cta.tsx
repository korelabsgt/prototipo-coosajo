import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SplitCtaProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "lime" | "subtle" | "forest";
  size?: "sm" | "md";
  className?: string;
}

export function SplitCta({
  children,
  href,
  onClick,
  type = "button",
  variant = "lime",
  size = "md",
  className,
}: SplitCtaProps) {
  const styles = {
    lime: {
      main: "bg-[#B8E953] text-[#0F2318] group-hover:bg-[#a9df3e]",
      icon: "bg-[#B8E953] text-[#0F2318] group-hover:bg-[#a9df3e]",
    },
    forest: {
      main: "bg-[#117A37] text-white group-hover:bg-[#0e682e]",
      icon: "bg-[#117A37] text-white group-hover:bg-[#0e682e]",
    },
    subtle: {
      main: "bg-secondary text-foreground group-hover:bg-[#B8E953] group-hover:text-[#0F2318]",
      icon: "bg-secondary text-foreground group-hover:bg-[#B8E953] group-hover:text-[#0F2318]",
    },
  }[variant];

  const padMain =
    size === "sm" ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm";
  const padIcon = size === "sm" ? "size-8" : "size-10";

  const content = (
    <>
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-semibold transition-colors",
          padMain,
          styles.main
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-lg transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          padIcon,
          styles.icon
        )}
      >
        <ArrowUpRight className={size === "sm" ? "size-3.5" : "size-4"} />
      </span>
    </>
  );

  const wrapperClass = cn(
    "group inline-flex items-center gap-1.5 cursor-pointer select-none",
    className
  );

  if (href) {
    return (
      <a href={href} className={wrapperClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={wrapperClass}>
      {content}
    </button>
  );
}
