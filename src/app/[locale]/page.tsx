import { BookOpen, Clock, Route } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FeatureHighlights } from "@/components/home/feature-highlights";
import { HomeHero } from "@/components/home/home-hero";
import { LicenceCard } from "@/components/licence-card";
import { SiteHeader } from "@/components/site-header";
import { licenceIds, type LicenceId } from "@/lib/licences";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tCommon = await getTranslations("common");
  const tLicences = await getTranslations("licences");

  const highlights = [
    { icon: Route, title: t("highlights.studyPath.title"), text: t("highlights.studyPath.text") },
    { icon: Clock, title: t("highlights.timedTests.title"), text: t("highlights.timedTests.text") },
    { icon: BookOpen, title: t("highlights.explanations.title"), text: t("highlights.explanations.text") },
  ];

  const licences = licenceIds.map((id) => ({
    id,
    title: tLicences(`${id}.title`),
    description: tLicences(`${id}.description`),
    tagline: tLicences(`${id}.tagline`),
    features: [
      tLicences(`${id}.featureStudyPath`),
      tLicences(`${id}.featurePractice`),
      tLicences(`${id}.featureExams`),
    ],
  }));

  return (
    <div className="flex min-h-full flex-col bg-background">
      <SiteHeader variant="home" />

      <main className="flex-1">
        <HomeHero
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          chooseLicence={t("chooseLicence")}
          chooseLicenceHint={t("chooseLicenceHint")}
          statFree={t("stats.free")}
          statModes={t("stats.modes")}
          statLicences={t("stats.licences")}
        />

        <section className="relative z-10 -mt-4 pb-16 sm:-mt-6 sm:pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              {licences.map((licence) => (
                <LicenceCard
                  key={licence.id}
                  id={licence.id as LicenceId}
                  title={licence.title}
                  description={licence.description}
                  tagline={licence.tagline}
                  features={licence.features}
                  cta={tCommon("startPracticing")}
                />
              ))}
            </div>
          </div>
        </section>

        <FeatureHighlights title={t("howItWorks")} items={highlights} />
      </main>

      <footer className="border-t bg-muted/20 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-foreground">{tCommon("appName")}</span>
          {" — "}
          {t("footer")}
        </p>
      </footer>
    </div>
  );
}
