import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  ListOrdered,
  Shuffle,
  Target,
} from "lucide-react";
import type { LicenceId } from "@/lib/licences";

export type HubMenuItemId =
  | "studyPath"
  | "theory"
  | "practice"
  | "mock"
  | "exam"
  | "progress";

export type HubMenuItem = {
  id: HubMenuItemId;
  icon: LucideIcon;
  href: `/${LicenceId}/${string}`;
};

function createHubMenu(licence: LicenceId): HubMenuItem[] {
  return [
    { id: "studyPath", icon: ListOrdered, href: `/${licence}/study` },
    { id: "theory", icon: BookOpen, href: `/${licence}/theory` },
    { id: "practice", icon: Target, href: `/${licence}/practice` },
    { id: "mock", icon: Shuffle, href: `/${licence}/mock` },
    { id: "exam", icon: ClipboardCheck, href: `/${licence}/exam` },
    { id: "progress", icon: BarChart3, href: `/${licence}/progress` },
  ];
}

export const bHubMenu = createHubMenu("b");
export const taxiHubMenu = createHubMenu("taxi");
