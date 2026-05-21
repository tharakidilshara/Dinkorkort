import type { TheoryLesson } from "@/content/taxi/types";

export const lessonTaxameter: TheoryLesson = {
  id: "taxameter",
  title: "Taxameterutrustning",
  blocks: [
    {
      type: "paragraph",
      text: "Fordon i taxitrafik ska ha godkänd taxameter eller särskild utrustning för taxifordon. Taxametern ska användas vid varje köruppdrag. Utrustning och fastsättning ska vara kontrollerad och plomberad.",
    },
    {
      type: "paragraph",
      text: "Taxameterutrustningen ska besiktas senast ett år från installation eller senaste besiktning. Vid besiktning upprättas kontrollrapport. SWEDAC utfärdar föreskrifter om krav och kontroll.",
    },
    {
      type: "heading",
      text: "Så används taxametern under körning",
    },
    {
      type: "image",
      image: {
        src: "/taxi-theory/taxameter/status.svg",
        alt: "Taxameterlägen: LEDIG, UPPTAGEN och STOPPAD",
        caption: "LEDIG när du inte kör uppdrag, UPPTAGEN under körning, STOPPAD efter avslutat uppdrag.",
      },
    },
    {
      type: "list",
      items: [
        "Registrera uppgifter om varje köruppdrag och körpass så att kvitton, följesedlar och körpassrapporter kan framställas.",
        "Fast pris: registrera priset när körningen påbörjas.",
        "Under körning: UPPTAGEN (äldre taxametrar: TARIFF).",
        "Efter avslutat uppdrag: STOPPAD (äldre: KASSA).",
        "När fordonet inte används för uppdrag: LEDIG — får inte vara LEDIG under pågående körning.",
        "Efter varje körning: skriv ut kvitto och erbjud till kunden; vid fakturering erbjud följesedel.",
      ],
    },
  ],
};
