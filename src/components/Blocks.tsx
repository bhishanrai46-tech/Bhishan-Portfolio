"use client";

import type { Block } from "@/content/types";
import { templates } from "@/content/templates";
import { safeHref, youtubeId, youtubeStart } from "@/lib/url";
import { Media } from "./Media";
import { T } from "./edit/T";
import { ELink } from "./edit/ELink";
import { AddItem, EditOnly, ItemControls } from "./edit/ItemControls";
import { useContent } from "./edit/ContentProvider";

/** A column of headings, text, quotes, images, videos and buttons that you can add to and reorder. */
export function Blocks({ path }: { path: string }) {
  const { get } = useContent();
  const blocks = get<Block[]>(path) ?? [];

  return (
    <div className="space-y-6">
      {blocks.map((b, i) => (
        <div key={i} className="relative">
          <ItemControls path={path} index={i} count={blocks.length} className="-top-3 right-0" />
          {b.type === "h2" && <T path={`${path}.${i}.text`} as="h2" className="display block pt-6 text-4xl md:text-5xl" placeholder="Heading" />}
          {b.type === "p" && <T path={`${path}.${i}.text`} as="p" multiline className="block text-lg leading-relaxed" placeholder="Write something…" />}
          {b.type === "quote" && (
            <T path={`${path}.${i}.text`} as="blockquote" multiline className="display block border-l-2 border-bronze pl-6 text-3xl md:text-4xl" placeholder="Quote" />
          )}
          {b.type === "image" && (
            <figure>
              <Media src={b.src} path={`${path}.${i}.src`} alt={b.caption || "Image"} label="Click to add image" className="aspect-[16/9] w-full" />
              <T path={`${path}.${i}.caption`} as="figcaption" className="mt-2 block text-sm opacity-70" placeholder="Caption (optional)" />
            </figure>
          )}
          {b.type === "video" && <VideoBlock block={b} path={`${path}.${i}`} />}
          {b.type === "button" && (
            <div>
              <ELink href={safeHref(b.href)} className="inline-flex bg-bronze-deep px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-ink">
                <T path={`${path}.${i}.label`} placeholder="Button text" />
              </ELink>
              <EditOnly>
                <T path={`${path}.${i}.href`} as="p" className="mt-2 block text-xs opacity-70" placeholder="Link address, e.g. https://… or /about" />
              </EditOnly>
            </div>
          )}
          {b.type === "divider" && <hr className="border-current opacity-20" />}
        </div>
      ))}
      <div data-blocks-end className="flex flex-wrap gap-2 pt-4">
        <AddItem path={path} item={templates.block.p} label="Text" />
        <AddItem path={path} item={templates.block.h2} label="Heading" />
        <AddItem path={path} item={templates.block.quote} label="Quote" />
        <AddItem path={path} item={templates.block.image} label="Image" />
        <AddItem path={path} item={templates.block.video} label="YouTube video" />
        <AddItem path={path} item={templates.block.button} label="Button" />
        <AddItem path={path} item={templates.block.divider} label="Divider" />
      </div>
    </div>
  );
}

function VideoBlock({ block, path }: { block: Extract<Block, { type: "video" }>; path: string }) {
  const id = youtubeId(block.url);
  const start = youtubeStart(block.url);
  return (
    <figure>
      {id ? (
        <div className="aspect-video w-full bg-ink">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ""}`}
            title={block.caption || "YouTube video"}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full"
          />
        </div>
      ) : (
        <EditOnly>
          <div className="flex aspect-video w-full items-center justify-center bg-ink-2 p-6 text-center text-sm text-muted-dark">Paste a YouTube link below to show the video here.</div>
        </EditOnly>
      )}
      <EditOnly>
        <T path={`${path}.url`} as="p" className="mt-2 block text-xs opacity-70" placeholder="YouTube link, e.g. https://www.youtube.com/watch?v=…" />
      </EditOnly>
      <T path={`${path}.caption`} as="figcaption" className="mt-2 block text-sm opacity-70" placeholder="Caption (optional)" />
    </figure>
  );
}
