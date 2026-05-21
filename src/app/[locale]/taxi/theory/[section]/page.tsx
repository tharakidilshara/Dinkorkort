import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HubSubpageShell } from "@/components/hub/hub-subpage-shell";
import { TaxiTheorySectionContent } from "@/components/theory/taxi-theory-section-content";
import {
  getTaxiTheorySectionBySlug,
  taxiTheorySectionSlugs,
} from "@/data/taxi-theory-sections";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string; section: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    taxiTheorySectionSlugs.map((section) => ({ locale, section }))
  );
}

export default async function TaxiTheorySectionPage({ params }: Props) {
  const { locale, section: sectionSlug } = await params;
  setRequestLocale(locale);

  const section = getTaxiTheorySectionBySlug(sectionSlug);
  if (!section) notFound();

  const t = await getTranslations(`taxiTheory.sections.${section.id}`);
  const tTheory = await getTranslations("taxiTheory");

  return (
    <HubSubpageShell
      licence="taxi"
      title={t("title")}
      description={t("description")}
      backHref="/taxi/theory"
      backLabel={tTheory("backToTheory")}
    >
      <TaxiTheorySectionContent section={section} />
    </HubSubpageShell>
  );
}
