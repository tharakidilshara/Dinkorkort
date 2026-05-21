import { getTranslations, setRequestLocale } from "next-intl/server";
import { HubSubpageShell } from "@/components/hub/hub-subpage-shell";
import { TaxiTheoryHub } from "@/components/theory/taxi-theory-hub";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function TaxiTheoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("taxiTheory");

  return (
    <HubSubpageShell
      licence="taxi"
      title={t("pageTitle")}
      description={t("pageDescription")}
    >
      <TaxiTheoryHub />
    </HubSubpageShell>
  );
}
