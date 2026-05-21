import { getTranslations } from "next-intl/server";
import { TaxiLicenseTheoryLesson } from "@/components/theory/taxi-license-theory-lesson";
import type { TaxiTheorySection } from "@/data/taxi-theory-sections";
import { hubThemes } from "@/lib/hub-themes";
import { cn } from "@/lib/utils";

type TaxiTheorySectionContentProps = {
  section: TaxiTheorySection;
};

export async function TaxiTheorySectionContent({
  section,
}: TaxiTheorySectionContentProps) {
  const t = await getTranslations("taxiTheory");
  const tSection = await getTranslations(`taxiTheory.sections.${section.id}`);
  const theme = hubThemes.taxi;
  const topics = tSection.raw("topics") as string[];
  const Icon = section.icon;

  if (section.id === "taxiLicense") {
    return <TaxiLicenseTheoryLesson part={section.part} />;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-2xl",
            theme.cardIconBg
          )}
        >
          <Icon className={cn("size-7", theme.cardIconColor)} aria-hidden />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
            {t("partLabel", { part: section.part })}
          </p>
          <h2 className={cn("font-heading text-xl font-bold sm:text-2xl", theme.sectionTitle)}>
            {tSection("title")}
          </h2>
          <p className={cn("mt-2 text-sm leading-relaxed sm:text-base", theme.sectionHint)}>
            {tSection("summary")}
          </p>
        </div>
      </div>

      <div>
        <h3 className={cn("font-heading text-base font-bold sm:text-lg", theme.sectionTitle)}>
          {t("topicsTitle")}
        </h3>
        <p className={cn("mt-1 text-sm", theme.sectionHint)}>{t("topicsHint")}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {topics.map((topic) => (
            <li
              key={topic}
              className="rounded-xl border border-amber-200/80 bg-amber-50/60 px-4 py-3 text-sm font-medium text-amber-950"
            >
              {topic}
            </li>
          ))}
        </ul>
      </div>

      <p
        className={cn(
          "rounded-2xl border border-dashed p-6 text-center text-sm",
          theme.comingSoon
        )}
      >
        {t("contentComingSoon")}
      </p>
    </div>
  );
}
