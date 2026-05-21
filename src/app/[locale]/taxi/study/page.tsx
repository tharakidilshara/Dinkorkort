import { getTranslations, setRequestLocale } from "next-intl/server";
import { HubSubpageShell } from "@/components/hub/hub-subpage-shell";
import { TaxiStudyPath } from "@/components/study-path/taxi-study-path";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function TaxiStudyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("taxiStudyPath");

  return (
    <HubSubpageShell
      licence="taxi"
      title={t("pageTitle")}
      description={t("pageDescription")}
    >
      <TaxiStudyPath />
    </HubSubpageShell>
  );
}
