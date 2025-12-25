"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Pastikan komponen sudah mount di client
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render placeholder dengan ukuran yang sama saat SSR
    return (
      <Button
        variant="ghost"
        size="icon"
        aria-label="Toggle theme"
        className={cn(
          "relative h-9 w-9 rounded-full border border-border/50 bg-background/60 backdrop-blur-md",
          className
        )}
      >
        <div className="h-4 w-4" />
      </Button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative h-9 w-9 rounded-full border border-border/50 bg-background/60 backdrop-blur-md hover:bg-accent transition-all",
        className
      )}
    >
      {/* Sun */}
      <Sun
        className={cn(
          "absolute h-4 w-4 rotate-0 scale-100 transition-all duration-300",
          isDark && "-rotate-90 scale-0"
        )}
      />

      {/* Moon */}
      <Moon
        className={cn(
          "absolute h-4 w-4 rotate-90 scale-0 transition-all duration-300",
          isDark && "rotate-0 scale-100"
        )}
      />
    </Button>
  );
}
