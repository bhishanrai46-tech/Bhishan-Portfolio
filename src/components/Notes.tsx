"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Plus } from "lucide-react";
import { templates } from "@/content/templates";
import { slugify, uniqueSlug } from "@/lib/url";
import { Reveal } from "./Reveal";
import { Section, useSectionMeta } from "./Section";
import { T } from "./edit/T";
import { ItemControls } from "./edit/ItemControls";
import { useContent } from "./edit/ContentProvider";

/** Articles: a headline and short description each. Clicking the headline opens the full article page. */
export function Notes() {
  const { content, editing, replace, set, save } = useContent();
  const router = useRouter();
  const { hidden } = useSectionMeta("notes");
  const notes = content.notes;
  // Nothing published yet: visitors don't need to see an empty section.
  if (hidden || (!editing && notes.length === 0)) return null;

  const addArticle = () =>
    replace((c) => {
      const slug = uniqueSlug("new-article", c.notes.map((n) => n.slug));
      return {
        ...c,
        notes: [...c.notes, templates.note(slug)],
        // make sure the Writing section is visible and in the menu
        sections: c.sections.map((s) => (s.id === "notes" ? { ...s, visible: true, nav: true } : s)),
      };
    });

  /** Save, then open the article page to write the full text. A "new-article" address is renamed after its headline. */
  const writeFull = async (i: number) => {
    const n = content.notes[i];
    let slug = n.slug;
    if (/^new-article(-\d+)?$/.test(slug) && n.title.trim()) {
      slug = uniqueSlug(slugify(n.title) || "article", content.notes.filter((_, k) => k !== i).map((x) => x.slug));
      set(`notes.${i}.slug`, slug);
    }
    if (await save()) router.push(`/notes/${slug}`);
  };

  return (
    <Section id="notes">
      <ul className="border-t border-line">
        {notes.map((n, i) => (
          <li key={n.slug} className="relative border-b border-line py-8 md:py-10">
            <Reveal>
            <ItemControls path="notes" index={i} count={notes.length} className="right-0 top-3" />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pr-28 text-bronze-deep">
              <T path={`notes.${i}.category`} className="eyebrow" placeholder="Category" />
              <span aria-hidden className="eyebrow">·</span>
              <T path={`notes.${i}.date`} className="eyebrow" placeholder="Date" />
              {n.draft && <span className="eyebrow border border-line px-2 py-0.5 text-muted">Draft</span>}
            </div>
            <h3 className="display mt-3 max-w-3xl text-[1.75rem] leading-tight md:text-4xl">
              {editing ? (
                <T path={`notes.${i}.title`} placeholder="Headline" />
              ) : (
                <Link href={`/notes/${n.slug}`} className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-bronze-deep hover:decoration-current">
                  {n.title}
                </Link>
              )}
            </h3>
            <T path={`notes.${i}.excerpt`} as="p" multiline className="mt-3 block max-w-2xl text-base leading-relaxed text-muted md:text-lg" placeholder="A short description" />
            {editing ? (
              <div className="mt-5 flex flex-wrap items-center gap-2" data-creator-ui>
                <button type="button" onClick={() => void writeFull(i)} className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 text-sm text-paper hover:bg-bronze-deep">
                  Write full article <ArrowRight size={15} aria-hidden />
                </button>
                <button type="button" onClick={() => set(`notes.${i}.draft`, !n.draft)} className="inline-flex min-h-11 items-center border border-ink/30 px-4 text-sm hover:border-bronze-deep hover:text-bronze-deep">
                  {n.draft ? "Publish (show to visitors)" : "Unpublish"}
                </button>
              </div>
            ) : (
              <Link href={`/notes/${n.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-ink hover:text-bronze-deep">
                Read article <ArrowRight size={15} aria-hidden />
                {n.readTime && <span className="text-muted">· {n.readTime}</span>}
              </Link>
            )}
            </Reveal>
          </li>
        ))}
      </ul>
      {editing && (
        <>
          <button type="button" data-creator-ui onClick={addArticle} className="mt-8 inline-flex min-h-12 items-center gap-2 border border-dashed border-ink/40 px-5 text-sm hover:border-bronze-deep hover:text-bronze-deep">
            <Plus size={15} /> Add article
          </button>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted" data-creator-ui>
            Type a headline and a short description here. Press “Write full article” to open its own page. Visitors only see an article once you press Publish and Save.
          </p>
        </>
      )}
    </Section>
  );
}
