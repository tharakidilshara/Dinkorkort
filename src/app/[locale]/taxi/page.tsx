import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function TaxiLicenceHubPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("common");
  const tLicence = await getTranslations("licences.taxi");
  const tHub = await getTranslations("hub");

  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader variant="taxi" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <Button
          variant="ghost"
          size="sm"
          className="mb-6 -ml-2"
          render={<Link href="/" />}
        >
          <ArrowLeft data-icon="inline-start" />
          {t("back")}
        </Button>
        <h1 className="text-2xl font-semibold">{tLicence("title")}</h1>
        <p className="mt-2 max-w-lg text-muted-foreground">
          {tLicence("description")}
        </p>
        <p className="mt-8 rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          {tHub("comingSoon")}
        </p>
      </main>
    </div>
  );
}
