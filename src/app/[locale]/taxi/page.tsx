import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HubOptionCard } from "@/components/hub/hub-option-card";
import { LicenceHubHero } from "@/components/hub/licence-hub-hero";
import { SiteHeader } from "@/components/site-header";
import { Link } from "@/i18n/navigation";
import { hubThemes } from "@/lib/hub-themes";
import { taxiHubMenu } from "@/lib/hub-menu";
import { Button } from "@/components/ui/button";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function TaxiHubPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("common");
  const tHub = await getTranslations("taxiHub");
  const theme = hubThemes.taxi;

  return (
    <div className={cn("flex min-h-full flex-col", theme.pageBg)}>
      <SiteHeader variant="taxi" />

      <LicenceHubHero
        licence="taxi"
        title={tHub("title")}
        description={tHub("description")}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Button
          variant="ghost"
          size="sm"
          className={cn("mb-6 -ml-2", theme.backButton)}
          render={<Link href="/" />}
        >
          <ArrowLeft data-icon="inline-start" />
          {t("back")}
        </Button>

        <h2 className={cn("font-heading text-lg font-bold sm:text-xl", theme.sectionTitle)}>
          {tHub("menuTitle")}
        </h2>
        <p className={cn("mt-1 text-sm sm:text-base", theme.sectionHint)}>
          {tHub("menuHint")}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {taxiHubMenu.map((item) => (
            <HubOptionCard
              key={item.id}
              licence="taxi"
              href={item.href}
              icon={item.icon}
              title={tHub(`options.${item.id}.title`)}
              description={tHub(`options.${item.id}.description`)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
