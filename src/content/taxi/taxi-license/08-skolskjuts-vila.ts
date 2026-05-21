import type { TheoryLesson } from "@/content/taxi/types";

export const lessonSkolskjutsVila: TheoryLesson = {
  id: "skolskjuts-vila",
  title: "Skolskjuts och vilotider",
  blocks: [
    {
      type: "heading",
      text: "Skolskjuts",
    },
    {
      type: "paragraph",
      text: "Skolskjuts ska planeras så att trafiksäkerheten tillgodoses. Fordonet ska ha skylt som visar skolskjuts. Vänsterdörrar ska inte kunna öppnas av passagerare; andra dörrar ska inte öppnas ofrivilligt. Sittplatser ska ha bilbälte.",
    },
    {
      type: "imageGrid",
      images: [
        {
          src: "/taxi-theory/school/skylt-dubbel.svg",
          alt: "Dubbelsidig skolskjutsskylt",
          caption: "Dubbelsidig skylt — genomlyst lykta tänd under hela resan",
        },
        {
          src: "/taxi-theory/school/skylt-enkel.svg",
          alt: "Enkelsidig skolskjutsskylt",
          caption: "Enkelsidig skylt fram och bak",
        },
      ],
    },
    {
      type: "list",
      items: [
        "Blinkers ska vara på 100 meter före och efter på- och avstigning",
        "Dubbelsidig skylt: lykta tänd under hela resan",
      ],
    },
    {
      type: "heading",
      text: "Vilotider i taxitrafik",
    },
    {
      type: "paragraph",
      text: "Regler om vilotid finns i förordning (1994:1297) och gäller bland annat taxitrafik enligt taxitrafiklagen. Arbetstidslagen gäller när du arbetar för arbetsgivare.",
    },
    {
      type: "heading",
      text: "Dygnsvila och personlig tidbok",
    },
    {
      type: "list",
      items: [
        "Minst 11 timmars dygnsvila under 24 timmar före transport (kan delas om en period är minst 8 timmar)",
        "Personlig tidbok med namn och adress från arbetsgivaren",
        "Anteckna dygnsvila före varje transport; ha boken med dig",
        "Visa på begäran för polis eller bilinspektör",
        "Godkänd färdskrivare kan ersätta tidbok under vissa villkor",
      ],
    },
  ],
};
