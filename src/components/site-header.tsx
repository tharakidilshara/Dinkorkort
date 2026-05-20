import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { GraduationCap } from "lucide-react";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { navThemes, type NavVariant } from "@/lib/nav-themes";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  variant?: NavVariant;
};

export async function SiteHeader({ variant = "default" }: SiteHeaderProps) {
  const t = await getTranslations("common");
  const theme = navThemes[variant];
  const isHome = variant === "home";

  return (
    <header className={cn("sticky top-0 z-50 font-nav", theme.shell)}>
      {isHome && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-pink-400/50 to-transparent"
          aria-hidden
        />
      )}

      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className={cn(
            "group flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90",
            theme.brand
          )}
        >
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-[1.02]",
              theme.logo
            )}
          >
            <GraduationCap className={cn("size-[1.15rem]", theme.logoIcon)} aria-hidden />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-heading text-base font-bold tracking-tight sm:text-[1.05rem]">
              {t("appName")}
            </span>
            <span
              className={cn(
                "mt-0.5 hidden truncate text-[0.7rem] font-medium tracking-wide sm:block",
                isHome ? "text-white/45" : "text-muted-foreground"
              )}
            >
              {t("freeBadge")}
            </span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <span
            className={cn(
              "hidden rounded-full border px-3 py-1 text-[0.7rem] font-semibold tracking-wide md:inline-flex",
              theme.badge
            )}
          >
            {t("freeBadge")}
          </span>
          <LocaleSwitcher variant={theme.locale} accent={variant} />
        </div>
      </div>
    </header>
  );
}
