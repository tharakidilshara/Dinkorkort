import type { TheoryLesson } from "@/content/taxi/types";

export const lessonVajningsregler: TheoryLesson = {
  id: "vajningsregler",
  title: "Väjningsregler",
  blocks: [
    {
      type: "paragraph",
      text: "Högerregeln gäller när inget annat anges. Trafikmärken och signaler har alltid företräde framför allmänna regler.",
    },
    {
      type: "image",
      image: {
        src: "/taxi-theory/signs/korsning.svg",
        alt: "Korsning där högerregeln gäller",
        caption: "I korsningar utan märken gäller högerregeln — väj för trafik från höger.",
      },
    },
    {
      type: "heading",
      text: "Väjningsplikt och stopplikt",
    },
    {
      type: "imageGrid",
      images: [
        {
          src: "/taxi-theory/signs/vajningsplikt.svg",
          alt: "Väjningspliktsmärke",
          caption: "Väjningsplikt",
        },
        {
          src: "/taxi-theory/signs/stopp.svg",
          alt: "Stopplikt",
          caption: "Stopplikt — full stopp",
        },
        {
          src: "/taxi-theory/signs/huvudled.svg",
          alt: "Huvudledsmärke",
          caption: "Huvudled — du har företräde",
        },
      ],
    },
    {
      type: "heading",
      text: "Övergångsställe och cykelöverfart",
    },
    {
      type: "imageGrid",
      images: [
        {
          src: "/taxi-theory/signs/overgangsstalle.svg",
          alt: "Märke för övergångsställe",
          caption: "Övergångsställe — väj för gående",
        },
        {
          src: "/taxi-theory/signs/cykeloverfart.svg",
          alt: "Märke för cykelöverfart",
          caption: "Cykelöverfart — väj för cyklister",
        },
      ],
    },
    {
      type: "heading",
      text: "Mötande trafik och bussregel",
    },
    {
      type: "image",
      image: {
        src: "/taxi-theory/signs/motande-vajningsplikt.svg",
        alt: "Väjningsplikt mot mötande trafik",
        caption: "Du har väjningsplikt mot mötande trafik när detta märke finns.",
      },
    },
    {
      type: "list",
      items: [
        "Vid 50 km/h eller lägre: lämna företräde åt buss som signalerar ut från hållplats",
        "Över 50 km/h: du får passera bussen",
        "Utfartsregel: väj för all trafik när du kör ut från parkering, fastighet eller liknande",
      ],
    },
    {
      type: "heading",
      text: "Trafiksignaler",
    },
    {
      type: "image",
      image: {
        src: "/taxi-theory/signs/trafiksignal-gron.svg",
        alt: "Grönt ljus med svängande trafik",
        caption: "Vid grönt ljus: väj för gående och cyklister vid sväng. Vid vänstersväng — väj för mötande trafik.",
      },
    },
    {
      type: "heading",
      text: "Körfält och motorväg",
    },
    {
      type: "list",
      items: [
        "Grundplacering: höger körfält. Vänster körfält vid vänstersväng",
        "Motorväg/motortrafikled: inga korsningar i samma plan, minst 40 km/h",
        "Moped klass I, traktor, cykel och hästfordon får inte köra där",
      ],
    },
  ],
};
