import type { TheoryLesson } from "@/content/taxi/types";

export const lessonDackLast: TheoryLesson = {
  id: "dack-last",
  title: "Däck och lastsäkring",
  blocks: [
    {
      type: "heading",
      text: "Vinterdäck",
    },
    {
      type: "paragraph",
      text: "Vinterdäck 1 december–31 mars vid vinterväglag. Dubbdäck 1 oktober–15 april, eller annan tid om vinterväglag råder eller befaras. Vinterväglag = snö, is, snömodd eller frost på vägen.",
    },
    {
      type: "heading",
      text: "Mönsterdjup och däckslitage",
    },
    {
      type: "list",
      items: [
        "Sommarväglag: minst 1,6 mm",
        "Vinterväglag lätta fordon: minst 3 mm",
        "Vinterväglag tunga fordon: minst 5 mm",
      ],
    },
    {
      type: "imageGrid",
      images: [
        {
          src: "/taxi-theory/tires/tire-low-pressure.svg",
          alt: "Däck med slitage på grund av lågt lufttryck",
          caption: "A — lågt tryck",
        },
        {
          src: "/taxi-theory/tires/tire-normal.svg",
          alt: "Normalt däck utan onormalt slitage",
          caption: "B — normalt",
        },
        {
          src: "/taxi-theory/tires/tire-high-pressure.svg",
          alt: "Däck med slitage på grund av högt lufttryck",
          caption: "C — högt tryck",
        },
      ],
    },
    {
      type: "heading",
      text: "Lastsäkring",
    },
    {
      type: "paragraph",
      text: "Last ska säkras mot glid, tipp, vandring och rullning. Säkring genom låsning, förstängning, surrning eller kombination. Säkringsutrustning får inte vara skadad och ska vara märkt.",
    },
    {
      type: "list",
      items: [
        "Framåt: minst 80 % av lastens vikt",
        "Bakåt och åt sidan: minst 50 % av lastens vikt",
        "Mer än 1 m utskjutande last ska märkas med flagga (dag) och lyktor/reflexer (natt)",
      ],
    },
  ],
};
