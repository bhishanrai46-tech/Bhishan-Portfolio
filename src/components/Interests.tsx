"use client";

import { templates } from "@/content/templates";
import { Media } from "./Media";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { T } from "./edit/T";
import { AddItem, ItemControls } from "./edit/ItemControls";
import { useContent } from "./edit/ContentProvider";

export function Interests() {
  const { content } = useContent();
  const items = content.interests;
  return (
    <Section id="interests">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {items.map((it, i) => {
          const tall = i === 0 || i === 5;
          return (
            <Reveal key={i} delay={(i % 3) * 0.07} className={tall ? "lg:row-span-2" : ""}>
              <figure className="on-dark group relative h-full min-h-[230px] overflow-hidden sm:min-h-[260px] bg-ink text-paper">
                <ItemControls path="interests" index={i} count={items.length} className="right-3 top-12" />
                <Media
                  src={it.image}
                  path={`interests.${i}.image`}
                  alt={it.title}
                  label="Add a photo"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className={`w-full transition-transform duration-700 group-hover:scale-[1.03] ${tall ? "h-full min-h-[230px] lg:min-h-[540px]" : "h-full min-h-[230px] sm:min-h-[260px]"}`}
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent p-3 pt-14 sm:p-6 sm:pt-16">
                  <p className="eyebrow text-bronze">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="display mt-1 text-xl leading-tight sm:text-2xl md:text-3xl">
                    <span className="pointer-events-auto">
                      <T path={`interests.${i}.title`} placeholder="Interest" />
                    </span>
                  </h3>
                  <p className="mt-1 text-xs text-muted-dark sm:text-sm">
                    <span className="pointer-events-auto">
                      <T path={`interests.${i}.text`} placeholder="A line about it" />
                    </span>
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>
      <AddItem path="interests" item={templates.interest} label="Add interest" className="mt-6" />
    </Section>
  );
}
