export type StudyPathInAppLink = "theory" | "practice" | "mock" | "exam";

export type PathStepContent = {
  id: string;
  number: number;
  title: string;
  summary: string;
  cost: string;
  details: string[];
  linkLabel?: string;
  externalUrl?: string;
  inAppLinks?: { key: StudyPathInAppLink; label: string; href: string }[];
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
