import type { IconType } from "react-icons";
import { GiScrollUnfurled } from "react-icons/gi";
import { LuAppWindow, LuAward, LuGamepad2 } from "react-icons/lu";
import { PiBriefcase } from "react-icons/pi";

export type SectionId =
  | "apps"
  | "games"
  | "projects"
  | "blog"
  | "credentials";

export const sections: Record<
  SectionId,
  {
    id: SectionId;
    href: string;
    label: string;
    Icon: IconType;
  }
> = {
  apps: {
    id: "apps",
    href: "/apps",
    label: "Apps",
    Icon: LuAppWindow,
  },
  games: {
    id: "games",
    href: "/games",
    label: "Games",
    Icon: LuGamepad2,
  },
  projects: {
    id: "projects",
    href: "/projects",
    label: "Projects",
    Icon: PiBriefcase,
  },
  blog: {
    id: "blog",
    href: "/blog",
    label: "Blog",
    Icon: GiScrollUnfurled,
  },
  credentials: {
    id: "credentials",
    href: "/certifications",
    label: "Credentials",
    Icon: LuAward,
  },
};

export const navSections = [
  sections.apps,
  sections.games,
  sections.projects,
  sections.blog,
  sections.credentials,
] as const;
