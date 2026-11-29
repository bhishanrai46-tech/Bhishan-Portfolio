"use client";

import { createElement, type ComponentType } from "react";
import type { SectionId } from "@/content/types";
import { About } from "./About";
import { Achievements } from "./Achievements";
import { Beyond } from "./Beyond";
import { Contact } from "./Contact";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { Interests } from "./Interests";
import { Journey } from "./Journey";
import { Notes } from "./Notes";
import { Projects } from "./Projects";
import { Skills } from "./Skills";

const registry: Record<SectionId, ComponentType> = {
  about: About,
  journey: Journey,
  experience: Experience,
  education: Education,
  projects: Projects,
  skills: Skills,
  interests: Interests,
  beyond: Beyond,
  achievements: Achievements,
  notes: Notes,
  contact: Contact,
};

/** Renders one section as the content of its own page. */
export function SectionView({ id }: { id: SectionId }) {
  return createElement(registry[id]);
}
