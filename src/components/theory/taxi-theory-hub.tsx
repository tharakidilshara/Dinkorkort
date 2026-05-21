import { getTranslations } from "next-intl/server";
import { HubOptionCard } from "@/components/hub/hub-option-card";
import { taxiTheorySections } from "@/data/taxi-theory-sections";
import { hubThemes } from "@/lib/hub-themes";
import { cn } from "@/lib/utils";

export async function TaxiTheoryHub() {
  const t = await getTranslations("taxiTheory");
  const theme = hubThemes.taxi;

  return (
    <div className="space-y-8">
      <p className="rounded-2xl border border-amber-200/90 bg-amber-50/80 px-5 py-4 text-sm leading-relaxed text-amber-950/85 sm:text-base">
        {t("intro")}
      </p>

      <div>
        <h2 className={cn("font-heading text-lg font-bold sm:text-xl", theme.sectionTitle)}>
          {t("sectionsTitle")}
        </h2>
        <p className={cn("mt-1 text-sm sm:text-base", theme.sectionHint)}>
          {t("sectionsHint")}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {taxiTheorySections.map((section) => (
            <HubOptionCard
              key={section.id}
              licence="taxi"
              href={`/taxi/theory/${section.slug}`}
              icon={section.icon}
              title={t(`sections.${section.id}.title`)}
              description={t(`sections.${section.id}.description`)}
              step={section.part}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
