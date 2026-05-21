import { lessonDackLast } from "@/content/taxi/taxi-license/05-dack-last";
import { lessonFordonKontroll } from "@/content/taxi/taxi-license/02-fordon-kontroll";
import { lessonFordonskannedom } from "@/content/taxi/taxi-license/04-fordonskannedom";
import { lessonLegitimation } from "@/content/taxi/taxi-license/01-legitimation";
import { lessonMiljo } from "@/content/taxi/taxi-license/06-miljo";
import { lessonSkolskjutsVila } from "@/content/taxi/taxi-license/08-skolskjuts-vila";
import { lessonTaxameter } from "@/content/taxi/taxi-license/03-taxameter";
import { lessonVajningsregler } from "@/content/taxi/taxi-license/07-vajningsregler";
import type { TheoryLesson } from "@/content/taxi/types";

export const taxiLicenseLessons: TheoryLesson[] = [
  lessonLegitimation,
  lessonFordonKontroll,
  lessonTaxameter,
  lessonFordonskannedom,
  lessonDackLast,
  lessonMiljo,
  lessonVajningsregler,
  lessonSkolskjutsVila,
];
