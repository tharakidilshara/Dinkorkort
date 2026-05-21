export type TaxiPathStepId =
  | "prerequisites"
  | "photo"
  | "theoryPractice"
  | "knowledgePart1"
  | "knowledgePart2"
  | "drivingTest"
  | "medical"
  | "application";

export type TaxiPathInAppLink = "theory" | "practice" | "mock" | "exam";

export type TaxiPathStep = {
  id: TaxiPathStepId;
  number: number;
  inAppLinks?: TaxiPathInAppLink[];
  externalUrl?: string;
};

export const taxiLicensePathSteps: TaxiPathStep[] = [
  {
    id: "prerequisites",
    number: 1,
    externalUrl:
      "https://www.transportstyrelsen.se/sv/vagtrafik/yrkestrafik/taxi/taxiforarlegitamation/",
  },
  {
    id: "photo",
    number: 2,
    externalUrl: "https://www.trafikverket.se/korkort/priser/",
  },
  {
    id: "theoryPractice",
    number: 3,
    inAppLinks: ["theory", "practice", "mock", "exam"],
  },
  {
    id: "knowledgePart1",
    number: 4,
    inAppLinks: ["mock", "exam"],
    externalUrl: "https://fp.trafikverket.se/Boka/",
  },
  {
    id: "knowledgePart2",
    number: 5,
    externalUrl: "https://fp.trafikverket.se/Boka/",
  },
  {
    id: "drivingTest",
    number: 6,
    externalUrl: "https://fp.trafikverket.se/Boka/",
  },
  {
    id: "medical",
    number: 7,
    externalUrl:
      "https://www.transportstyrelsen.se/sv/vagtrafik/yrkestrafik/taxi/taxiforarlegitamation/",
  },
  {
    id: "application",
    number: 8,
    externalUrl:
      "https://www.transportstyrelsen.se/sv/vagtrafik/yrkestrafik/taxi/taxiforarlegitamation/ansokan-om-taxiforarlegitimation/",
  },
];
