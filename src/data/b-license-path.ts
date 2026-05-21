export type BPathStepId =
  | "permit"
  | "eyeTest"
  | "risk"
  | "theoryPractice"
  | "knowledgeTest"
  | "drivingTest"
  | "licenseCard";

export type BPathInAppLink = "theory" | "practice" | "mock" | "exam";

export type BPathStep = {
  id: BPathStepId;
  number: number;
  inAppLinks?: BPathInAppLink[];
  externalUrl?: string;
};

export const bLicensePathSteps: BPathStep[] = [
  {
    id: "permit",
    number: 1,
    externalUrl:
      "https://www.transportstyrelsen.se/sv/vagtrafik/Korkort/ta-korkort/personbil-och-latt-lastbil/b-personbil-och-latt-lastbil/",
  },
  { id: "eyeTest", number: 2 },
  {
    id: "risk",
    number: 3,
    externalUrl: "https://www.storaholm.se/risk-education-in-english/",
  },
  {
    id: "theoryPractice",
    number: 4,
    inAppLinks: ["theory", "practice"],
  },
  {
    id: "knowledgeTest",
    number: 5,
    inAppLinks: ["mock", "exam"],
    externalUrl: "https://fp.trafikverket.se/Boka/",
  },
  {
    id: "drivingTest",
    number: 6,
    externalUrl: "https://fp.trafikverket.se/Boka/",
  },
  { id: "licenseCard", number: 7 },
];

export const bPathVideos = [
  {
    id: "knowledgeTestVideo",
    url: "https://www.youtube.com/watch?v=9WgnfUYETcw",
  },
  {
    id: "drivingTestVideo",
    url: "https://www.youtube.com/watch?v=JP_bUiwuXpI",
  },
] as const;
