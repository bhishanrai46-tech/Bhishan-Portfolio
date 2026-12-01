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
import { Blocks } from "./Blocks";
import { Notes } from "./Notes";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
import { useContent } from "./edit/ContentProvider";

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

/** Extra text, images, videos and buttons you add to a section's page. Empty and invisible for visitors until used. */
export function SectionExtras({ id, home = false }: { id: SectionId; home?: boolean }) {
  const { content, editing } = useContent();
  const idx = content.sections.findIndex((s) => s.id === id);
  const blocks = content.sections[idx]?.blocks ?? [];
  if (idx < 0 || (!editing && blocks.length === 0)) return null;
  return (
    <section id={home ? undefined : "page-extras"} className="bg-paper-2 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        {editing && <p className="eyebrow mb-6 text-bronze-deep">Extra content for this page. Add text, images, videos and buttons below.</p>}
        <Blocks path={`sections.${idx}.blocks`} />
      </div>
    </section>
  );
}

/** Every section in menu order, for scrolling the whole home page. */
export function AllSections() {
  const { content, editing } = useContent();
  return (
    <>
      {content.sections
        .filter((s) => s.visible || editing)
        .map((s) => (
          <div key={s.id}>
            <SectionView id={s.id} />
            <SectionExtras id={s.id} home />
          </div>
        ))}
    </>
  );
}
