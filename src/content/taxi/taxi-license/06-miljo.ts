import type { TheoryLesson } from "@/content/taxi/types";

export const lessonMiljo: TheoryLesson = {
  id: "miljo",
  title: "Miljö och miljökörning",
  blocks: [
    {
      type: "heading",
      text: "Växthuseffekten",
    },
    {
      type: "paragraph",
      text: "Växthuseffekten uppstår när en del av värmen från jordytan värmer atmosfären i stället för att stråla ut i rymden. Koldioxid från människans verksamhet bidrar mest till global uppvärmning. Biltrafiken står för cirka 30 % av koldioxidutsläppen i Sverige.",
    },
    {
      type: "heading",
      text: "Katalysator",
    },
    {
      type: "paragraph",
      text: "Katalysatorn omvandlar kolväten, kolmonoxid och kväveoxider till kväve, koldioxid och vattenånga. Behöver cirka 5–7 minuters körning för att fungera fullt ut.",
    },
    {
      type: "heading",
      text: "Eco driving — tips",
    },
    {
      type: "list",
      items: [
        "Planera körningen, håll jämn fart, undvik onödiga stopp",
        "Öka farten bestämt, växla tidigt (t.ex. 1-2-4-3-5)",
        "Motorbromsa tidigt",
        "Undvik kallstarter — använd motorvärmare (max 1,5–2 timmar i stark kyla)",
        "Rätt däcktryck, ta bort takbox/räcke när det inte behövs",
        "Regelbunden service minskar förbrukning och utsläpp",
      ],
    },
    {
      type: "heading",
      text: "Motorvärmare — ungefärliga tider",
    },
    {
      type: "list",
      items: ["+10 °C: cirka 30 min", "0 °C: cirka 60 min", "−10 °C: cirka 90 min"],
    },
    {
      type: "heading",
      text: "Miljöklasser och miljözoner",
    },
    {
      type: "paragraph",
      text: "Nya personbilar i Sverige ska klara Euro 6. Kommuner kan införa miljözon klass 1, 2 eller 3. Klass 2 för lätta fordon: bensin Euro 5/6, diesel Euro 6. Klass 3: el, bränslecell, gas (Euro VI för gas) och vissa laddhybrider.",
    },
    {
      type: "paragraph",
      text: "Miljözon klass 1 för tunga fordon finns i bland annat Stockholm, Göteborg, Malmö, Uppsala och Umeå. Undantag finns för t.ex. färdtjänst och fordon med parkeringstillstånd för rörelsehindrade.",
    },
  ],
};
