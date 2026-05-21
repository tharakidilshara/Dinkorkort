import type { LicenceId } from "@/lib/licences";

export type LicenceTheme = {
  id: LicenceId;
  /** Card surface */
  gradient: string;
  gradientHover: string;
  glow: string;
  ring: string;
  mesh: string;
  /** Icon & badge */
  iconBg: string;
  iconColor: string;
  badge: string;
  /** Typography on light card */
  title: string;
  description: string;
  featureText: string;
  featureDot: string;
  check: string;
  watermark: string;
  /** CTA button */
  cta: string;
  ctaHover: string;
  /** Hero / accents elsewhere */
  heroBlob: string;
  heroVehicle: string;
  heroVehicleGlow: string;
  highlightBorder: string;
  highlightIcon: string;
};

export const licenceThemes: Record<LicenceId, LicenceTheme> = {
  b: {
    id: "b",
    gradient:
      "bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300/90",
    gradientHover:
      "group-hover:from-pink-100 group-hover:via-rose-200 group-hover:to-pink-200",
    glow: "shadow-[0_24px_48px_-12px_rgba(236,72,153,0.4)]",
    ring: "ring-pink-400/50 group-hover:ring-pink-500/70",
    mesh: "bg-[radial-gradient(ellipse_at_top_right,rgba(244,114,182,0.45),transparent_60%)]",
    iconBg: "bg-pink-300/85 shadow-sm",
    iconColor: "text-pink-800",
    badge: "border-pink-400/50 bg-pink-300/70 text-pink-900",
    title: "text-pink-950",
    description: "text-pink-900/75",
    featureText: "text-pink-900/85",
    featureDot: "bg-pink-500",
    check: "text-pink-600",
    watermark: "text-pink-400/25",
    cta: "bg-pink-600 text-white shadow-md shadow-pink-500/25",
    ctaHover: "group-hover:bg-pink-700 group-hover:shadow-pink-500/35",
    heroBlob: "bg-pink-400/25",
    heroVehicle: "text-pink-200/[0.06]",
    heroVehicleGlow:
      "drop-shadow-[0_0_80px_rgba(236,72,153,0.45)] drop-shadow-[0_0_140px_rgba(244,114,182,0.25)]",
    highlightBorder: "sm:border-pink-400/40",
    highlightIcon: "bg-pink-200 text-pink-800",
  },
  taxi: {
    id: "taxi",
    gradient:
      "bg-gradient-to-br from-yellow-100 via-amber-50 to-yellow-200/90",
    gradientHover:
      "group-hover:from-yellow-50 group-hover:via-amber-100 group-hover:to-yellow-100",
    glow: "shadow-[0_24px_48px_-12px_rgba(250,204,21,0.4)]",
    ring: "ring-yellow-300/60 group-hover:ring-yellow-400/80",
    mesh: "bg-[radial-gradient(ellipse_at_top_left,rgba(253,230,138,0.85),transparent_60%)]",
    iconBg: "bg-yellow-200/80 shadow-sm",
    iconColor: "text-amber-700",
    badge: "border-yellow-300/50 bg-yellow-200/60 text-amber-900",
    title: "text-amber-950",
    description: "text-amber-900/75",
    featureText: "text-amber-900/85",
    featureDot: "bg-amber-500",
    check: "text-amber-600",
    watermark: "text-yellow-500/30",
    cta: "bg-amber-600 text-white shadow-md shadow-amber-500/25",
    ctaHover: "group-hover:bg-amber-700 group-hover:shadow-amber-500/35",
    heroBlob: "bg-yellow-400/30",
    heroVehicle: "text-yellow-200/[0.06]",
    heroVehicleGlow:
      "drop-shadow-[0_0_80px_rgba(250,204,21,0.5)] drop-shadow-[0_0_140px_rgba(251,191,36,0.28)]",
    highlightBorder: "sm:border-yellow-300/40",
    highlightIcon: "bg-yellow-100 text-amber-700",
  },
};
