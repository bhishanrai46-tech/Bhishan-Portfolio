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
        <ul className="mt-6 grid grid-cols-1 gap-px border border-line-dark bg-line-dark sm:grid-cols-2 sm:mt-8 lg:grid-cols-3">
          {pages.map((s, i) => (
            <li key={s.id} className="bg-ink">
              <Link href={`/${s.id}`} className="group flex min-h-[4.25rem] items-center gap-4 p-4 transition-colors hover:bg-ink-2 active:bg-ink-2 sm:min-h-32 sm:flex-col sm:items-stretch sm:justify-between sm:gap-6 sm:p-6 md:min-h-40 md:p-8">
                <span className="eyebrow w-7 shrink-0 text-muted-dark sm:w-auto">{String(i + 1).padStart(2, "0")}</span>
                <span className="display min-w-0 flex-1 text-2xl leading-tight sm:flex-none sm:text-3xl md:text-4xl">
                  {s.label}
                  {!s.visible && <span className="ml-2 text-xs text-bronze">(hidden)</span>}
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line-dark text-bronze transition-colors group-hover:border-bronze sm:hidden">
                  <ArrowUpRight size={18} aria-hidden />
                </span>
                <ArrowUpRight size={20} className="hidden text-bronze transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:order-first sm:ml-auto sm:block" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
