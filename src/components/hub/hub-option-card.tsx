import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { hubThemes } from "@/lib/hub-themes";
import type { LicenceId } from "@/lib/licences";
import { cn } from "@/lib/utils";

type HubOptionCardProps = {
  licence: LicenceId;
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  step?: number;
};

export function HubOptionCard({
  licence,
  href,
  icon: Icon,
  title,
  description,
  step,
}: HubOptionCardProps) {
  const theme = hubThemes[licence];

  return (
    <Link
      href={href}
      className={cn(
        "group flex items-start gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6",
        theme.card
      )}
    >
      <span
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-xl sm:size-14",
          theme.cardIconBg
        )}
      >
        {step !== undefined ? (
          <span className={cn("font-heading text-lg font-bold", theme.cardIconColor)}>
            {step}
          </span>
        ) : (
          <Icon className={cn("size-6 sm:size-7", theme.cardIconColor)} aria-hidden />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className={cn("font-heading text-base font-bold sm:text-lg", theme.cardTitle)}>
          {title}
        </h3>
        <p className={cn("mt-1 text-sm leading-relaxed", theme.cardDescription)}>
          {description}
        </p>
      </div>
      <ArrowRight
        className={cn(
          "mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-0.5",
          theme.cardIconColor
        )}
        aria-hidden
      />
    </Link>
  );
}
