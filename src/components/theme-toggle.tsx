"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useMounted() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const currentTheme: "light" | "dark" =
    mounted && resolvedTheme === "dark" ? "dark" : "light";

  return (
    <AnimatedThemeToggler
      theme={currentTheme}
      onThemeChange={(nextTheme) => setTheme(nextTheme)}
      className={cn(
        buttonVariants({ variant: "outline", size: "icon" }),
        "cursor-pointer"
      )}
      aria-label={
        currentTheme === "dark"
          ? "Cambiar a tema claro"
          : "Cambiar a tema oscuro"
      }
      title={
        currentTheme === "dark"
          ? "Cambiar a tema claro"
          : "Cambiar a tema oscuro"
      }
    />
  );
}
