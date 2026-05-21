import type { LicenceId } from "@/lib/licences";

export type StudyPathVariant = LicenceId;

export const studyPathThemes: Record<
  StudyPathVariant,
  {
    card: string;
    cardHover: string;
    title: string;
    summary: string;
    bullet: string;
    bulletDot: string;
    costBadge: string;
    inAppBox: string;
    inAppLabel: string;
    inAppButton: string;
    externalLink: string;
    overviewBox: string;
    overviewLabel: string;
    overviewText: string;
    overviewCostNote: string;
    overviewItem: string;
    overviewNumber: string;
    timeline: string;
    stepNumber: string;
    stepRing: string;
    videosBox: string;
    videosTitle: string;
    videosHint: string;
    videoLink: string;
    footer: string;
    footerText: string;
  }
> = {
  b: {
    card: "rounded-2xl border border-pink-300/70 bg-rose-50/95 p-5 shadow-sm transition-shadow duration-300 hover:shadow-md hover:shadow-pink-200/30 sm:p-6",
    cardHover: "",
    title: "font-heading text-lg font-bold text-pink-950 sm:text-xl",
    summary: "mt-2 text-sm leading-relaxed text-pink-950/80 sm:text-base",
    bullet: "flex gap-2 text-sm leading-relaxed text-pink-900/85",
    bulletDot: "mt-2 size-1.5 shrink-0 rounded-full bg-pink-500",
    costBadge:
      "shrink-0 rounded-full border border-pink-300/60 bg-pink-100/80 px-3 py-1 text-xs font-semibold text-pink-900",
    inAppBox: "mt-5 rounded-xl border border-pink-300/50 bg-pink-100/50 p-4",
    inAppLabel: "text-xs font-semibold uppercase tracking-wide text-pink-800",
    inAppButton: "bg-pink-600 text-white hover:bg-pink-700",
    externalLink:
      "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-pink-700 underline-offset-4 hover:text-pink-900 hover:underline",
    overviewBox:
      "rounded-2xl border border-pink-300/60 bg-gradient-to-br from-pink-100/80 to-rose-50 p-5 sm:p-6",
    overviewLabel: "text-sm font-medium text-pink-800",
    overviewText: "mt-2 text-sm leading-relaxed text-pink-950/85 sm:text-base",
    overviewCostNote: "mt-2 text-xs text-pink-800/75 sm:text-sm",
    overviewItem: "flex items-center gap-2 rounded-lg bg-white/70 px-3 py-2 text-sm text-pink-900",
    overviewNumber:
      "flex size-6 shrink-0 items-center justify-center rounded-full bg-pink-600 text-xs font-bold text-white",
    timeline:
      "absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-300 md:block",
    stepNumber:
      "flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-600 text-base font-bold text-white shadow-lg shadow-pink-400/40 ring-4 ring-rose-50 motion-safe:animate-[path-pulse_2.5s_ease-in-out_infinite] sm:size-14",
    stepRing: "",
    videosBox: "rounded-2xl border border-pink-300/60 bg-rose-50/90 p-5 sm:p-6",
    videosTitle: "font-heading text-lg font-bold text-pink-950",
    videosHint: "mt-1 text-sm text-pink-900/75",
    videoLink:
      "inline-flex items-center rounded-xl border border-pink-300/70 bg-white px-4 py-2.5 text-sm font-medium text-pink-800 transition-all hover:border-pink-400 hover:bg-pink-50 hover:shadow-sm",
    footer: "mt-8 border-t border-pink-200/80 pb-4 pt-6",
    footerText: "text-center text-xs leading-relaxed text-pink-800/70 sm:text-sm",
  },
  taxi: {
    card: "rounded-2xl border border-amber-300/70 bg-amber-50/95 p-5 shadow-sm transition-shadow duration-300 hover:shadow-md hover:shadow-amber-200/30 sm:p-6",
    cardHover: "",
    title: "font-heading text-lg font-bold text-amber-950 sm:text-xl",
    summary: "mt-2 text-sm leading-relaxed text-amber-950/80 sm:text-base",
    bullet: "flex gap-2 text-sm leading-relaxed text-amber-900/85",
    bulletDot: "mt-2 size-1.5 shrink-0 rounded-full bg-amber-500",
    costBadge:
      "shrink-0 rounded-full border border-amber-300/60 bg-amber-100/80 px-3 py-1 text-xs font-semibold text-amber-900",
    inAppBox: "mt-5 rounded-xl border border-amber-300/50 bg-amber-100/50 p-4",
    inAppLabel: "text-xs font-semibold uppercase tracking-wide text-amber-800",
    inAppButton: "bg-amber-600 text-white hover:bg-amber-700",
    externalLink:
      "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 underline-offset-4 hover:text-amber-950 hover:underline",
    overviewBox:
      "rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-100/80 to-yellow-50 p-5 sm:p-6",
    overviewLabel: "text-sm font-medium text-amber-900",
    overviewText: "mt-2 text-sm leading-relaxed text-amber-950/85 sm:text-base",
    overviewCostNote: "mt-2 text-xs text-amber-900/75 sm:text-sm",
    overviewItem:
      "flex items-center gap-2 rounded-lg bg-white/70 px-3 py-2 text-sm text-amber-950",
    overviewNumber:
      "flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white",
    timeline:
      "absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-300 md:block",
    stepNumber:
      "flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 text-base font-bold text-white shadow-lg shadow-amber-400/40 ring-4 ring-amber-50 motion-safe:animate-[path-pulse-amber_2.5s_ease-in-out_infinite] sm:size-14",
    stepRing: "",
    videosBox: "rounded-2xl border border-amber-300/60 bg-amber-50/90 p-5 sm:p-6",
    videosTitle: "font-heading text-lg font-bold text-amber-950",
    videosHint: "mt-1 text-sm text-amber-900/75",
    videoLink:
      "inline-flex items-center rounded-xl border border-amber-300/70 bg-white px-4 py-2.5 text-sm font-medium text-amber-900 transition-all hover:border-amber-400 hover:bg-amber-50 hover:shadow-sm",
    footer: "mt-8 border-t border-amber-200/80 pb-4 pt-6",
    footerText: "text-center text-xs leading-relaxed text-amber-900/70 sm:text-sm",
  },
};
