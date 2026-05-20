import type { LicenceId } from "@/lib/licences";

export type NavVariant = "home" | "default" | LicenceId;

export type NavTheme = {
  shell: string;
  logo: string;
  logoIcon: string;
  brand: string;
  badge: string;
  locale: "light" | "dark";
};

export const navThemes: Record<NavVariant, NavTheme> = {
  home: {
    shell:
      "border-b border-white/[0.08] bg-[#0f1219]/90 shadow-[0_1px_0_0_rgba(236,72,153,0.15),0_1px_24px_-4px_rgba(0,0,0,0.4)] backdrop-blur-xl",
    logo: "bg-gradient-to-br from-pink-400 via-rose-400 to-pink-600 shadow-lg shadow-pink-500/35 ring-1 ring-pink-300/40",
    logoIcon: "text-white",
    brand: "text-white",
    badge:
      "border-pink-400/20 bg-pink-500/10 text-pink-100/80",
    locale: "dark",
  },
  b: {
    shell:
      "border-b border-pink-200/60 bg-gradient-to-r from-pink-50/95 via-white/95 to-rose-50/90 shadow-sm backdrop-blur-md",
    logo: "bg-gradient-to-br from-pink-400 to-rose-500 shadow-md shadow-pink-300/40 ring-1 ring-pink-200/80",
    logoIcon: "text-white",
    brand: "text-pink-950",
    badge: "border-pink-200/80 bg-pink-100/80 text-pink-800/90",
    locale: "light",
  },
  taxi: {
    shell:
      "border-b border-yellow-200/60 bg-gradient-to-r from-yellow-50/95 via-white/95 to-amber-50/90 shadow-sm backdrop-blur-md",
    logo: "bg-gradient-to-br from-amber-400 to-yellow-500 shadow-md shadow-amber-300/40 ring-1 ring-yellow-200/80",
    logoIcon: "text-white",
    brand: "text-amber-950",
    badge: "border-yellow-200/80 bg-yellow-100/80 text-amber-900/90",
    locale: "light",
  },
  default: {
    shell: "border-b border-border/80 bg-background/90 shadow-sm backdrop-blur-md",
    logo: "bg-gradient-to-br from-pink-400 to-rose-500 shadow-md shadow-pink-200/50",
    logoIcon: "text-white",
    brand: "text-foreground",
    badge: "border-border bg-muted/60 text-muted-foreground",
    locale: "light",
  },
};
