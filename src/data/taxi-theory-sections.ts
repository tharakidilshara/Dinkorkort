import { BadgeCheck, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type TaxiTheorySectionId = "safetyBehavior" | "taxiLicense";

export type TaxiTheorySection = {
  id: TaxiTheorySectionId;
  slug: string;
  part: number;
  icon: LucideIcon;
};

export const taxiTheorySections: TaxiTheorySection[] = [
  {
    id: "safetyBehavior",
    slug: "safety-behavior",
    part: 1,
    icon: Shield,
  },
  {
    id: "taxiLicense",
    slug: "taxi-license",
    part: 2,
    icon: BadgeCheck,
  },
];

export function getTaxiTheorySectionBySlug(
  slug: string
): TaxiTheorySection | undefined {
  return taxiTheorySections.find((s) => s.slug === slug);
}

export const taxiTheorySectionSlugs = taxiTheorySections.map((s) => s.slug);
