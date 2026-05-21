import { Car, CarTaxiFront } from "lucide-react";
import type { LicenceId } from "@/lib/licences";
import { hubThemes } from "@/lib/hub-themes";
import { cn } from "@/lib/utils";

type LicenceHubHeroProps = {
  licence: LicenceId;
  title: string;
  description: string;
};

const heroIcons = {
  b: Car,
  taxi: CarTaxiFront,
} as const;

export function LicenceHubHero({
  licence,
  title,
  description,
}: LicenceHubHeroProps) {
  const theme = hubThemes[licence];
  const Icon = heroIcons[licence];

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b",
        theme.hero,
        theme.heroBorder
      )}
    >
      <div className={cn("absolute inset-0", theme.heroMesh)} aria-hidden />
      {Icon && (
        <Icon
          className={cn(
            "pointer-events-none absolute -bottom-8 -right-6 size-40 rotate-[-8deg] sm:size-52",
            theme.heroWatermark
          )}
          strokeWidth={0.7}
          aria-hidden
        />
      )}
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <h1 className={cn("font-heading text-2xl font-bold sm:text-3xl", theme.heroTitle)}>
          {title}
        </h1>
        <p className={cn("mt-2 max-w-2xl text-base sm:text-lg", theme.heroDescription)}>
          {description}
        </p>
      </div>
    </section>
  );
}
