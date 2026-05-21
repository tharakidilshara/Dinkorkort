import { getTranslations } from "next-intl/server";
import { AnimatedStudyPath } from "@/components/study-path/animated-study-path";
import type {
  PathStepContent,
  StudyPathInAppLink,
} from "@/components/study-path/path-step-types";
import { taxiLicensePathSteps } from "@/data/taxi-license-path";

const inAppHrefs: Record<StudyPathInAppLink, string> = {
  theory: "/taxi/theory",
  practice: "/taxi/practice",
  mock: "/taxi/mock",
  exam: "/taxi/exam",
};

export async function TaxiStudyPath() {
  const t = await getTranslations("taxiStudyPath");

  const steps: PathStepContent[] = await Promise.all(
    taxiLicensePathSteps.map(async (step) => {
      const tStep = await getTranslations(`taxiStudyPath.steps.${step.id}`);
      const details = tStep.raw("details") as string[];

      return {
        id: step.id,
        number: step.number,
        title: tStep("title"),
        summary: tStep("summary"),
        cost: tStep("cost"),
        details,
        linkLabel: tStep("linkLabel") || undefined,
        externalUrl: step.externalUrl,
        inAppLinks: step.inAppLinks?.map((key) => ({
          key,
          label: t(`inAppLinks.${key}`),
          href: inAppHrefs[key],
        })),
      };
    })
  );

  const overviewStepIds = taxiLicensePathSteps.map((s) => s.id);

  const shortTitles = Object.fromEntries(
    overviewStepIds.map((id) => [id, t(`steps.${id}.shortTitle`)])
  );

  return (
    <AnimatedStudyPath
      variant="taxi"
      steps={steps}
      overviewStepIds={overviewStepIds}
      labels={{
        overviewLabel: t("overviewLabel"),
        overview: t("overview"),
        costLabel: t("costLabel"),
        costNote: t("costNote"),
        inAppLabel: t("inAppLabel"),
        videosTitle: t("videosTitle"),
        videosHint: t("videosHint"),
        footerNote: t("footerNote"),
        shortTitles,
        videoLabels: {},
      }}
    />
  );
}
