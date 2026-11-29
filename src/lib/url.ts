/** Links and image addresses come from editable content, so only allow safe kinds. */
export function safeHref(href: unknown): string {
  const v = typeof href === "string" ? href.trim() : "";
  if (!v) return "#";
  if (v.startsWith("/") || v.startsWith("#")) return v;
  if (/^(https?:|mailto:|tel:)/i.test(v)) return v;
  return "#";
}

export function safeSrc(src: unknown): string {
  const v = typeof src === "string" ? src.trim() : "";
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  // Photos stored in Blob are shown through this site, which is more reliable than the storage address.
  const blob = /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/uploads\/([a-f0-9]{16}\.[a-z]+)$/i.exec(v);
  if (blob) return `/api/uploads/${blob[1]}`;
  if (/^https:\/\//i.test(v)) return v;
  return "";
}

export function slugify(input: string): string {
  const s = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60)
    .replace(/^-+|-+$/g, "");
  return s || "untitled";
}

export function uniqueSlug(base: string, taken: string[]): string {
  let slug = slugify(base);
  let n = 2;
  while (taken.includes(slug)) slug = `${slugify(base)}-${n++}`;
  return slug;
}

/** The 11-character id of a YouTube link (watch, youtu.be, shorts, embed), or "". */
export function youtubeId(url: unknown): string {
  const v = typeof url === "string" ? url.trim() : "";
  const m = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#/]|$)/.exec(v);
  return m ? m[1] : "";
}

/** Start time in seconds from a link such as ...&t=1154s, or 0. */
export function youtubeStart(url: unknown): number {
  const v = typeof url === "string" ? url : "";
  const m = /[?&#](?:t|start)=(\d{1,6})/.exec(v);
  return m ? Number(m[1]) : 0;
}
