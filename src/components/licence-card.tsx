import { ArrowRight, Car, CarTaxiFront, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { LicenceId } from "@/lib/licences";
import { getLicencePath } from "@/lib/licences";
import { licenceThemes } from "@/lib/licence-themes";
import { cn } from "@/lib/utils";

const icons = {
  b: Car,
  taxi: CarTaxiFront,
} as const;

type LicenceCardProps = {
  id: LicenceId;
  title: string;
  description: string;
  tagline: string;
  features: string[];
  cta: string;
};

export function LicenceCard({
  id,
  title,
  description,
  tagline,
  features,
  cta,
}: LicenceCardProps) {
  const theme = licenceThemes[id];
  const Icon = icons[id];
  const WatermarkIcon = icons[id];

  return (
    <Link
      href={getLicencePath(id)}
      className={cn(
        "group relative flex min-h-[340px] flex-col overflow-hidden rounded-3xl border border-white/60 ring-2 ring-inset transition-all duration-500 sm:min-h-[380px]",
        theme.gradient,
        theme.gradientHover,
        theme.glow,
        theme.ring
      )}
    >
      <div className={cn("absolute inset-0", theme.mesh)} aria-hidden />
      <WatermarkIcon
        className={cn(
          "pointer-events-none absolute -bottom-6 -right-6 size-48 rotate-[-12deg] sm:size-56",
          theme.watermark
        )}
        strokeWidth={0.8}
        aria-hidden
      />

      <div className="relative flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm",
              theme.badge
            )}
          >
            {tagline}
          </span>
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-2xl sm:size-14",
              theme.iconBg
            )}
          >
            <Icon className={cn("size-6 sm:size-7", theme.iconColor)} aria-hidden />
          </span>
        </div>

        <div className="mt-6 flex-1">
          <h3
            className={cn(
              "font-heading text-2xl font-bold tracking-tight sm:text-3xl",
              theme.title
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "mt-3 max-w-sm text-sm leading-relaxed sm:text-base",
              theme.description
            )}
          >
            {description}
          </p>
        </div>

        <ul className="mt-6 space-y-2.5">
          {features.map((feature) => (
            <li
              key={feature}
              className={cn(
                "flex items-center gap-2.5 text-sm",
                theme.featureText
              )}
            >
              <span
                className={cn("size-1.5 shrink-0 rounded-full", theme.featureDot)}
                aria-hidden
              />
              <Check className={cn("size-3.5 shrink-0", theme.check)} aria-hidden />
              {feature}
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-300 sm:w-auto",
            theme.cta,
            theme.ctaHover,
            "group-hover:gap-3"
          )}
        >
          {cta}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </div>
      </div>
    </Link>
  );
}
