import type { LicenceId } from "@/lib/licences";

export type HubTheme = {
  pageBg: string;
  hero: string;
  heroBorder: string;
  heroMesh: string;
  heroTitle: string;
  heroDescription: string;
  heroWatermark: string;
  sectionTitle: string;
  sectionHint: string;
  card: string;
  cardIconBg: string;
  cardIconColor: string;
  cardTitle: string;
  cardDescription: string;
  backButton: string;
  comingSoon: string;
};

/** Soft warm themes — not too light, not too dark */
export const hubThemes: Record<LicenceId, HubTheme> = {
  taxi: {
    pageBg: "bg-gradient-to-b from-amber-50/90 via-[#faf8f4] to-amber-50/50",
    hero:
      "bg-gradient-to-br from-amber-100/90 via-yellow-50 to-amber-50/80",
    heroBorder: "border-amber-200/80",
    heroMesh:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.25),transparent_60%)]",
    heroTitle: "text-amber-950",
    heroDescription: "text-amber-900/75",
    heroWatermark: "text-amber-500/20",
    sectionTitle: "text-amber-950",
    sectionHint: "text-amber-800/70",
    card:
      "border-amber-200/90 bg-white/95 shadow-sm hover:border-amber-300 hover:bg-white hover:shadow-md hover:shadow-amber-200/40",
    cardIconBg: "bg-amber-100 shadow-sm ring-1 ring-amber-200/70",
    cardIconColor: "text-amber-700",
    cardTitle: "text-amber-950",
    cardDescription: "text-amber-900/70",
    backButton:
      "text-amber-800 hover:bg-amber-100/80 hover:text-amber-950",
    comingSoon:
      "border-amber-200/90 bg-amber-50/90 text-amber-900/65",
  },
  b: {
    pageBg: "bg-gradient-to-b from-rose-100/95 via-[#f5e8ec] to-pink-100/80",
    hero:
      "bg-gradient-to-br from-pink-200/95 via-rose-100 to-pink-200",
    heroBorder: "border-pink-300/70",
    heroMesh:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(244,114,182,0.35),transparent_60%)]",
    heroTitle: "text-pink-950",
    heroDescription: "text-pink-950/80",
    heroWatermark: "text-pink-500/25",
    sectionTitle: "text-pink-950",
    sectionHint: "text-pink-900/75",
    card:
      "border-pink-300/80 bg-rose-50/95 shadow-sm hover:border-pink-400 hover:bg-rose-50 hover:shadow-md hover:shadow-pink-300/35",
    cardIconBg: "bg-pink-200/90 shadow-sm ring-1 ring-pink-300/60",
    cardIconColor: "text-pink-800",
    cardTitle: "text-pink-950",
    cardDescription: "text-pink-950/75",
    backButton: "text-pink-900 hover:bg-pink-200/60 hover:text-pink-950",
    comingSoon: "border-pink-300/80 bg-pink-100/90 text-pink-900/75",
  },
};
