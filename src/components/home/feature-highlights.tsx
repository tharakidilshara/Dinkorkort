import type { LucideIcon } from "lucide-react";
import { licenceThemes } from "@/lib/licence-themes";
import { cn } from "@/lib/utils";

type Highlight = {
  icon: LucideIcon;
  title: string;
  text: string;
};

type FeatureHighlightsProps = {
  title: string;
  items: Highlight[];
};

const accentByIndex = [
  licenceThemes.b,
  null,
  licenceThemes.taxi,
] as const;

export function FeatureHighlights({ title, items }: FeatureHighlightsProps) {
  return (
    <section className="relative border-t bg-muted/30 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {title}
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-6">
          {items.map(({ icon: Icon, title: itemTitle, text }, i) => {
            const accent = accentByIndex[i];

            return (
              <li
                key={itemTitle}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
                  accent?.highlightBorder,
                  i === 1 && "sm:border-border"
                )}
              >
                <div
                  className={cn(
                    "mb-4 flex size-11 items-center justify-center rounded-xl transition-colors",
                    accent?.highlightIcon,
                    i === 1 && "bg-primary/10 text-primary"
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="font-heading text-base font-semibold">{itemTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
