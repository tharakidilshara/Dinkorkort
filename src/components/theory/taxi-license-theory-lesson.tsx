import { getLocale, getTranslations } from "next-intl/server";
import { TheoryLessonArticle } from "@/components/theory/theory-lesson-article";
import { getTaxiLicenseLessons } from "@/content/taxi/taxi-license/get-lessons";
import { cn } from "@/lib/utils";

type TaxiLicenseTheoryLessonProps = {
  part?: number;
};

export async function TaxiLicenseTheoryLesson({ part = 2 }: TaxiLicenseTheoryLessonProps) {
  const locale = await getLocale();
  const t = await getTranslations("taxiTheory");
  const tSection = await getTranslations("taxiTheory.sections.taxiLicense");
  const lessons = getTaxiLicenseLessons(locale);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white",
            "bg-gradient-to-br from-amber-500 to-yellow-600 shadow-md shadow-amber-300/30"
          )}
        >
          {part}
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
            {t("partLabel", { part })}
          </p>
          <h2 className={cn("font-heading text-xl font-bold text-amber-950 sm:text-2xl")}>
            {tSection("title")}
          </h2>
          <p className={cn("mt-2 text-sm leading-relaxed text-amber-950/80 sm:text-base")}>
            {tSection("summary")}
          </p>
        </div>
      </div>

      <TheoryLessonArticle
        lessons={lessons}
        tocTitle={t("lessonsTitle")}
        tocHint={t("lessonsHint")}
      />
    </div>
  );
}
