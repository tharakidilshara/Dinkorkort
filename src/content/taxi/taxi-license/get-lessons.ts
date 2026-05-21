import { taxiLicenseLessons as lessonsSv } from "@/content/taxi/taxi-license/index";
import { taxiLicenseLessonsEn } from "@/content/taxi/taxi-license/lessons.en";
import type { TheoryLesson } from "@/content/taxi/types";

export function getTaxiLicenseLessons(locale: string): TheoryLesson[] {
  return locale === "en" ? taxiLicenseLessonsEn : lessonsSv;
}
