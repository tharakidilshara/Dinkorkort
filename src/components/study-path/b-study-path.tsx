import { getTranslations } from "next-intl/server";
import { AnimatedStudyPath } from "@/components/study-path/animated-study-path";
import type {
  PathStepContent,
  StudyPathInAppLink,
} from "@/components/study-path/path-step-types";
import { bLicensePathSteps, bPathVideos } from "@/data/b-license-path";

const inAppHrefs: Record<StudyPathInAppLink, string> = {
  theory: "/b/theory",
  practice: "/b/practice",
  mock: "/b/mock",
  exam: "/b/exam",
};

export async function BStudyPath() {
  const t = await getTranslations("bStudyPath");

  const steps: PathStepContent[] = await Promise.all(
    bLicensePathSteps.map(async (step) => {
      const tStep = await getTranslations(`bStudyPath.steps.${step.id}`);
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

  const overviewStepIds = bLicensePathSteps
    .filter((s) => s.id !== "licenseCard")
    .map((s) => s.id);

  const shortTitles = Object.fromEntries(
    overviewStepIds.map((id) => [id, t(`steps.${id}.shortTitle`)])
  );

  const videoLabels = Object.fromEntries(
    bPathVideos.map((v) => [v.id, t(`videos.${v.id}`)])
  );

  return (
    <AnimatedStudyPath
      variant="b"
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
        videoLabels,
      }}
      videos={[...bPathVideos]}
    />
  );
}
