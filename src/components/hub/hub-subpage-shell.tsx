import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LicenceHubHero } from "@/components/hub/licence-hub-hero";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { hubThemes } from "@/lib/hub-themes";
import type { LicenceId } from "@/lib/licences";
import { cn } from "@/lib/utils";

type HubSubpageShellProps = {
  licence: LicenceId;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
};

export async function HubSubpageShell({
  licence,
  title,
  description,
  backHref,
  backLabel,
  children,
}: HubSubpageShellProps) {
  const tHub = await getTranslations(`${licence}Hub`);
  const theme = hubThemes[licence];

  return (
    <div className={cn("flex min-h-full flex-col", theme.pageBg)}>
      <SiteHeader variant={licence} />
      <LicenceHubHero licence={licence} title={title} description={description} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Button
          variant="ghost"
          size="sm"
          className={cn("mb-6 -ml-2", theme.backButton)}
          render={<Link href={backHref ?? `/${licence}`} />}
        >
          <ArrowLeft data-icon="inline-start" />
          {backLabel ?? tHub("backToHub")}
        </Button>
        {children ?? (
          <p
            className={cn(
              "rounded-2xl border border-dashed p-8 text-center text-sm",
              theme.comingSoon
            )}
          >
            {tHub("comingSoon")}
          </p>
        )}
      </main>
    </div>
  );
}
