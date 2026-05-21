import type { BPathInAppLink, BPathStepId } from "@/data/b-license-path";

export type PathStepContent = {
  id: BPathStepId;
  number: number;
  title: string;
  summary: string;
  cost: string;
  details: string[];
  linkLabel?: string;
  externalUrl?: string;
  inAppLinks?: { key: BPathInAppLink; label: string; href: string }[];
};

export type StudyPathLabels = {
  overviewLabel: string;
  overview: string;
  costLabel: string;
  costNote: string;
  inAppLabel: string;
  videosTitle: string;
  videosHint: string;
  footerNote: string;
  shortTitles: Record<string, string>;
  videoLabels: Record<string, string>;
};
