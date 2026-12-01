"use client";

import type { CSSProperties } from "react";
import { templates } from "@/content/templates";
import { Media } from "./Media";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { T } from "./edit/T";
import { AddItem, ItemControls } from "./edit/ItemControls";
import { useContent } from "./edit/ContentProvider";

const COLORS = ["#5fb3a8", "#d9654f", "#8a6bbf", "#e0b13a", "#4f86b5"];

/** A winding road down the page. Each milestone is a colourful map pin on a bend; cards alternate sides on large screens. */
export function Journey() {
  const { content, editing } = useContent();
  const items = content.journey;
  return (
    <Section id="journey" tone="dark">
      <ol className="relative">
        {/* Phones: a straight dashed road down the left edge. */}
        <span aria-hidden className="absolute bottom-0 left-[18px] top-0 w-3 -translate-x-1/2 rounded-full bg-[#2a2c31] md:hidden">
          <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-paper/45" />
        </span>

        {items.map((j, i) => {
          const left = i % 2 === 0; // pin on the left bend, card on the right
          const x = left ? 28 : 72;
          const c = COLORS[i % COLORS.length];
          const style = { "--c": c, "--x": `${x}%` } as CSSProperties;
          return (
            <li key={i} style={style} className="relative pb-10 pl-14 last:pb-0 md:grid md:min-h-[21rem] md:grid-cols-2 md:items-center md:gap-0 md:pb-0 md:pl-0">
              {/* Large screens: one S-bend of road per milestone. */}
              <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block">
                <path d={`M50 0 C50 25 ${x} 25 ${x} 50 C${x} 75 50 75 50 100`} fill="none" stroke="#2a2c31" strokeWidth="22" strokeLinecap="butt" vectorEffect="non-scaling-stroke" />
                <path d={`M50 0 C50 25 ${x} 25 ${x} 50 C${x} 75 50 75 50 100`} fill="none" stroke="#f5f4f0" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="9 9" vectorEffect="non-scaling-stroke" />
              </svg>

              {/* The pin */}
              <span aria-hidden className="absolute left-[18px] top-1 z-10 -translate-x-1/2 md:left-[var(--x)] md:top-1/2 md:-translate-y-1/2">
                <span className="relative -mt-0 flex h-9 w-9 rotate-45 items-center justify-center rounded-full rounded-br-none shadow-[0_6px_14px_rgba(0,0,0,0.45)] ring-2 ring-paper/90 md:-mt-7" style={{ background: c }}>
                  <span className="-rotate-45 text-sm font-semibold text-ink">{i + 1}</span>
                </span>
              </span>

              <Reveal className={`relative ${left ? "md:col-start-2 md:pl-12" : "md:col-start-1 md:row-start-1 md:pr-12"}`}>
                <div className="relative border border-line-dark border-t-4 bg-ink-2 p-5 md:p-7" style={{ borderTopColor: c }}>
                  <ItemControls path="journey" index={i} count={items.length} className="right-2 top-2" />
                  <T path={`journey.${i}.date`} as="p" className="eyebrow block [color:var(--c)]" placeholder="Date" />
                  <T path={`journey.${i}.title`} as="h3" className="display mt-2 block text-2xl leading-tight md:text-3xl" placeholder="Title" />
                  <T path={`journey.${i}.text`} as="p" multiline className="mt-3 block text-[0.95rem] leading-relaxed text-muted-dark" placeholder="Description" />
                  {(j.image || editing) && (
                    <Media src={j.image} path={`journey.${i}.image`} alt={j.title} label="Milestone photo (optional)" className="mt-5 aspect-[16/10] w-full" />
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
      <AddItem path="journey" item={templates.journey} label="Add milestone" light className="mt-10" />
    </Section>
  );
}
