import { getTranslations, setRequestLocale } from "next-intl/server";
import { HubSubpageShell } from "@/components/hub/hub-subpage-shell";
import { BStudyPath } from "@/components/study-path/b-study-path";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function BStudyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("bStudyPath");

  return (
    <HubSubpageShell
      licence="b"
      title={t("pageTitle")}
      description={t("pageDescription")}
    >
      <BStudyPath />
    </HubSubpageShell>
  );
}
