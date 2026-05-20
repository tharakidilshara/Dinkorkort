"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { NavVariant } from "@/lib/nav-themes";
import { cn } from "@/lib/utils";

const locales: Locale[] = ["sv", "en"];

type LocaleSwitcherProps = {
  variant?: "light" | "dark";
  accent?: NavVariant;
};

const accentActive = {
  home: "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/30",
  b: "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm shadow-pink-400/25",
  taxi: "bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-sm shadow-amber-400/25",
  default: "bg-foreground text-background shadow-sm",
} as const;

export function LocaleSwitcher({
  variant = "light",
  accent = "default",
}: LocaleSwitcherProps) {
  const t = useTranslations("language");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const isDark = variant === "dark";

  function switchLocale(next: Locale) {
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  }

  return (
    <div
      className={cn(
        "flex items-center gap-0.5 rounded-xl p-1 font-nav",
        isDark
          ? "border border-white/12 bg-white/[0.06] backdrop-blur-sm"
          : "border border-border/80 bg-muted/40"
      )}
      role="group"
      aria-label={t("label")}
    >
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => switchLocale(loc)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200",
            locale === loc
              ? accentActive[accent === "home" || accent === "b" || accent === "taxi" ? accent : "default"]
              : isDark
                ? "text-white/55 hover:bg-white/10 hover:text-white"
                : "text-muted-foreground hover:bg-background/80 hover:text-foreground"
          )}
          aria-pressed={locale === loc}
        >
          {t(loc)}
        </button>
      ))}
    </div>
  );
}
