import type { TheoryLesson } from "@/content/taxi/types";

export const lessonFordonskannedom: TheoryLesson = {
  id: "fordonskannedom",
  title: "Fordonskännedom och säkerhetssystem",
  blocks: [
    {
      type: "heading",
      text: "ABS-bromsar",
    },
    {
      type: "paragraph",
      text: "ABS (Anti-lock Braking System) är låsningsfria bromsar som känner av när hjulen börjar låsa sig vid kraftig inbromsning. Systemet släpper då på bromstrycket så att däcken rullar och greppet återfås.",
    },
    {
      type: "heading",
      text: "Antisladd och antispinn",
    },
    {
      type: "paragraph",
      text: "Antisladdsystem känner av sladd och bromsar enskilda hjul för att stabilisera bilen — beräknas minska olycksrisken med över 50 % på vått väglag. Antispinn minskar kraften till hjulen genom lägre motoreffekt eller individuell hjulbromsning.",
    },
    {
      type: "heading",
      text: "Belysning",
    },
    {
      type: "imageGrid",
      images: [
        {
          src: "/taxi-theory/lights/parkeringsljus.svg",
          alt: "Bil med parkeringsljus tända",
          caption: "Parkeringsljus",
        },
        {
          src: "/taxi-theory/lights/halvljus.svg",
          alt: "Bil med halvljus och parkeringsljus",
          caption: "Halvljus + parkeringsljus",
        },
      ],
    },
    {
      type: "heading",
      text: "Motorutrymmet",
    },
    {
      type: "list",
      items: [
        "Spolarvätska, bromsvätska, motorolja och kylarvätska (glykol och vatten)",
        "Bromsservo: utan fungerande servo krävs mycket hårdare bromsning",
        "Styrservo: vid start ska ratten bli lättare att vrida om servon fungerar",
      ],
    },
    {
      type: "heading",
      text: "Varningslampor i instrumentpanelen",
    },
    {
      type: "image",
      image: {
        src: "/taxi-theory/dashboard/varningslampor.svg",
        alt: "Exempel på varningslampor i instrumentpanelen",
        caption: "Vanliga symboler: broms/olja, ABS/ESP, krockkudde (SRS), däcktryck (TPMS), motorvärme och låg oljenivå.",
      },
    },
    {
      type: "list",
      items: [
        "ABS/ESP: blinkar under aktivering, fast sken = fel i systemet",
        "Krockkudde (SRS): lampa tänd = airbag fungerar inte vid kollision",
        "TPMS: varnar för lågt däcktryck",
        "Motortemperatur eller låg olja — stanna och åtgärda",
      ],
    },
  ],
};
