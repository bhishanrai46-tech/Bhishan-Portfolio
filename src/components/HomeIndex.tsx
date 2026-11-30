"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { useContent } from "./edit/ContentProvider";

/** The list of pages under the hero on the home page. */
export function HomeIndex() {
  const { content, editing } = useContent();
  const pages = content.sections.filter((s) => s.visible || editing);
  return (
    <section id="explore" className="on-dark bg-ink pb-16 pt-8 text-paper md:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow text-bronze">Explore</p>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-px border border-line-dark bg-line-dark lg:grid-cols-3">
          {pages.map((s, i) => (
            <li key={s.id} className="bg-ink">
              <Link href={`/${s.id}`} className="group flex h-full flex-col justify-between gap-6 p-4 transition-colors hover:bg-ink-2 sm:p-6 md:gap-8 md:p-8">
                <span className="flex items-start justify-between">
                  <span className="eyebrow text-muted-dark">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={18} className="text-bronze transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="display text-2xl leading-tight sm:text-3xl md:text-4xl">
                  {s.label}
                  {!s.visible && <span className="ml-2 text-xs text-bronze">(hidden)</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
