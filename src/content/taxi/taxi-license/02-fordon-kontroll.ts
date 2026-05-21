import type { TheoryLesson } from "@/content/taxi/types";

export const lessonFordonKontroll: TheoryLesson = {
  id: "fordon-kontroll",
  title: "Fordon, anmälan och poliskontroll",
  blocks: [
    {
      type: "heading",
      text: "Fordon i taxitrafik",
    },
    {
      type: "paragraph",
      text: "Tillståndshavaren ska anmäla de fordon som ska användas i taxitrafiken till Transportstyrelsen via e-tjänst. Du kan bara anmäla fordon som är registreringsbesiktat för taxitrafik. Vid anmälan kan du beställa gula registreringsskyltar och ange vilken redovisningscentral taxametern ska överföra uppgifter till.",
    },
    {
      type: "heading",
      text: "Dokument vid poliskontroll",
    },
    {
      type: "list",
      items: [
        "Vilotidsboken",
        "Senaste besiktningsprotokoll av taxametersutrustning",
        "Taxiförarlegitimation",
        "Körkort",
        "Kvitto eller följesedel på senaste körningen",
        "Körpassrapport på de två senaste dygnen (48 timmar)",
      ],
    },
    {
      type: "heading",
      text: "Körkortsbehörigheter (viktigt för taxi)",
    },
    {
      type: "paragraph",
      text: "Bokstäverna på punkt 9 på körkortet visar vilken behörighet du har. För taxiförare är B-körkort och taxiförarlegitimation centralt.",
    },
    {
      type: "table",
      headers: ["Behörighet", "Körkortsålder", "Ger rätt att köra"],
      rows: [
        [
          "B",
          "18 år (21 år för trehjulig MC över 15 kW)",
          "Personbil eller lätt lastbil max 3,5 ton; släp max 750 kg eller sammanlagt max 3,5 ton; terrängvagn; motorredskap klass I; tre- och fyrhjulig motorcykel. Ger även moped klass I och II, traktor a/b, motorredskap klass II.",
        ],
        [
          "Taxiförarlegitimation",
          "21 år eller B-körkort i två år",
          "Yrkesmässig personbilstrafik (taxi) — kräver godkända prov och lämplighetsprövning.",
        ],
      ],
    },
  ],
};
