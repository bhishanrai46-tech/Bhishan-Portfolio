"use client";

import type { CSSProperties, ReactNode } from "react";
import type { Block, Shape } from "@/content/types";
import { templates } from "@/content/templates";
import { ALL_FONTS, fontHref, fontStack, knownFont } from "@/content/theme";
import { safeHref, youtubeId, youtubeStart } from "@/lib/url";
import { Media } from "./Media";
import { T } from "./edit/T";
import { ELink } from "./edit/ELink";
import { AddItem, EditOnly, ItemControls } from "./edit/ItemControls";
import { useContent } from "./edit/ContentProvider";

const SHAPES: [Shape, string][] = [
  ["auto", "Original"],
  ["square", "Square"],
  ["landscape", "Landscape"],
  ["wide", "Wide"],
  ["portrait", "Portrait"],
];
const WIDTHS: ["s" | "m" | "l" | "full", string][] = [
  ["s", "Small"],
  ["m", "Medium"],
  ["l", "Large"],
  ["full", "Full"],
];
const WIDTH_CLASS = { s: "w-2/5", m: "w-3/5", l: "w-4/5", full: "w-full" } as const;
const COLS_CLASS = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-4",
} as const;

const shapeOf = (v: unknown, fallback: Shape): Shape => (SHAPES.some(([s]) => s === v) ? (v as Shape) : fallback);
const fitOf = (v: unknown) => (v === "contain" ? "contain" : "cover");

/** One row of choices shown only while editing. */
function Choice<V extends string | number>({ label, value, options, onPick }: { label: string; value: V; options: [V, string][]; onPick: (v: V) => void }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span className="mr-1 opacity-60">{label}</span>
      {options.map(([v, text]) => (
        <button
          key={String(v)}
          type="button"
          data-creator-ui
          onClick={() => onPick(v)}
          aria-pressed={value === v}
          className={`border px-2 py-1 transition-colors ${value === v ? "border-[#0b0c0d] bg-[#0b0c0d] text-[#f5f4f0]" : "border-black/25 hover:border-[#86602f] hover:text-[#86602f]"}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function OptionBar({ children }: { children: ReactNode }) {
  return (
    <EditOnly>
      <div data-creator-ui className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 border border-dashed border-black/25 bg-white/40 p-2 text-[#0b0c0d]">
        {children}
      </div>
    </EditOnly>
  );
}

function FontPicker({ value, onPick }: { value: string; onPick: (v: string) => void }) {
  return (
    <label className="flex items-center gap-1.5 text-xs" data-creator-ui>
      <span className="mr-1 opacity-60">Font</span>
      <select value={knownFont(value)} onChange={(e) => onPick(e.target.value)} className="border border-black/25 bg-white px-2 py-1 text-[#0b0c0d]">
        <option value="">Site default</option>
        {ALL_FONTS.map((f) => (
          <option key={f.name} value={f.name}>
            {f.name}
          </option>
        ))}
      </select>
    </label>
  );
}

/** A column of text, images, photo rows, videos and buttons that you can add to, reorder and style. */
export function Blocks({ path }: { path: string }) {
  const { get, set } = useContent();
  const blocks = get<Block[]>(path) ?? [];
  const fonts = [...new Set(blocks.map((b) => ("font" in b ? knownFont(b.font) : "")).filter(Boolean))];
  const narrow = "mx-auto w-full max-w-3xl";

  return (
    <div className="space-y-8">
      {fonts.map((f) => {
        const href = fontHref(f);
        return href ? <link key={f} rel="stylesheet" href={href} precedence="block-fonts" /> : null;
      })}
      {blocks.map((b, i) => {
        const here = `${path}.${i}`;
        const font = "font" in b ? knownFont(b.font) : "";
        const stack = font ? fontStack(font) : "";
        const style = stack ? ({ fontFamily: stack, "--font-serif": stack, "--font-sans": stack } as CSSProperties) : undefined;
        const wide = b.type === "image" || b.type === "gallery";
        return (
          <div key={i} className={`relative ${wide ? "" : narrow}`} style={style}>
            <ItemControls path={path} index={i} count={blocks.length} className="-top-3 right-0" />

            {(b.type === "h2" || b.type === "p" || b.type === "quote" || b.type === "button") && (
              <OptionBar>
                <FontPicker value={font} onPick={(v) => set(`${here}.font`, v)} />
              </OptionBar>
            )}

            {b.type === "h2" && <T path={`${here}.text`} as="h2" className="display block pt-2 text-4xl md:text-5xl" placeholder="Heading" />}
            {b.type === "p" && <T path={`${here}.text`} as="p" multiline className="block text-lg leading-relaxed" placeholder="Write something…" />}
            {b.type === "quote" && (
              <T path={`${here}.text`} as="blockquote" multiline className="display block border-l-2 border-bronze pl-6 text-3xl md:text-4xl" placeholder="Quote" />
            )}

            {b.type === "image" && (
              <figure>
                <OptionBar>
                  <Choice label="Size" value={b.width ?? "l"} options={WIDTHS} onPick={(v) => set(`${here}.width`, v)} />
                  <Choice label="Shape" value={shapeOf(b.shape, "wide")} options={SHAPES} onPick={(v) => set(`${here}.shape`, v)} />
                  <Choice label="Photo" value={fitOf(b.fit)} options={[["cover", "Fill"], ["contain", "Show all"]]} onPick={(v) => set(`${here}.fit`, v)} />
                </OptionBar>
                <div className={`mx-auto ${WIDTH_CLASS[b.width ?? "l"] ?? "w-4/5"}`}>
                  <Media
                    src={b.src}
                    path={`${here}.src`}
                    alt={b.caption || "Image"}
                    label="Click to add image"
                    className="w-full"
                    shape={shapeOf(b.shape, "wide")}
                    fit={fitOf(b.fit)}
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                  <T path={`${here}.caption`} as="figcaption" className="mt-2 block text-sm opacity-70" placeholder="Caption (optional)" />
                </div>
              </figure>
            )}

            {b.type === "gallery" && <Gallery block={b} path={here} />}
            {b.type === "video" && <VideoBlock block={b} path={here} />}

            {b.type === "button" && (
              <div>
                <ELink href={safeHref(b.href)} className="inline-flex bg-bronze-deep px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-ink">
                  <T path={`${here}.label`} placeholder="Button text" />
                </ELink>
                <EditOnly>
                  <T path={`${here}.href`} as="p" className="mt-2 block text-xs opacity-70" placeholder="Link address, e.g. https://… or /about" />
                </EditOnly>
              </div>
            )}
            {b.type === "divider" && <hr className="border-current opacity-20" />}
          </div>
        );
      })}
      <div data-blocks-end className={`flex flex-wrap gap-2 pt-4 ${narrow}`}>
        <AddItem path={path} item={templates.block.p} label="Text" />
        <AddItem path={path} item={templates.block.h2} label="Heading" />
        <AddItem path={path} item={templates.block.quote} label="Quote" />
        <AddItem path={path} item={templates.block.image} label="Image" />
        <AddItem path={path} item={templates.block.gallery} label="Photo row / columns" />
        <AddItem path={path} item={templates.block.video} label="YouTube video" />
        <AddItem path={path} item={templates.block.button} label="Button" />
        <AddItem path={path} item={templates.block.divider} label="Divider" />
      </div>
    </div>
  );
}

/** Several photos side by side: pick the number of columns and the picture shape. */
function Gallery({ block, path }: { block: Extract<Block, { type: "gallery" }>; path: string }) {
  const { set } = useContent();
  const cols = ([1, 2, 3, 4] as const).includes(block.columns as 1) ? (block.columns as 1 | 2 | 3 | 4) : 3;
  const shape = shapeOf(block.shape, "square");
  const fit = fitOf(block.fit);
  const images = Array.isArray(block.images) ? block.images : [];
  return (
    <div>
      <OptionBar>
        <Choice label="Columns" value={cols} options={[[1, "1"], [2, "2"], [3, "3"], [4, "4"]]} onPick={(v) => set(`${path}.columns`, v)} />
        <Choice label="Photo size" value={shape} options={SHAPES} onPick={(v) => set(`${path}.shape`, v)} />
        <Choice label="Photo" value={fit} options={[["cover", "Fill"], ["contain", "Show all"]]} onPick={(v) => set(`${path}.fit`, v)} />
      </OptionBar>
      <div className={`grid items-start gap-3 md:gap-4 ${COLS_CLASS[cols]}`}>
        {images.map((im, i) => (
          <figure key={i} className="relative">
            <ItemControls path={`${path}.images`} index={i} count={images.length} className="left-2 top-12" />
            <Media src={im.src} path={`${path}.images.${i}.src`} alt={im.caption || `Photo ${i + 1}`} label="Click to add photo" className="w-full" shape={shape} fit={fit} sizes={`(max-width: 640px) ${cols >= 3 ? 50 : 100}vw, ${Math.round(100 / cols)}vw`} />
            <T path={`${path}.images.${i}.caption`} as="figcaption" className="mt-2 block text-sm opacity-70" placeholder="Caption (optional)" />
          </figure>
        ))}
      </div>
      <div className="pt-3">
        <AddItem path={`${path}.images`} item={templates.block.galleryImage} label="Add another photo" />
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
