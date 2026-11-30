"use client";

import { useContent } from "./edit/ContentProvider";

export type NavItem = { label: string; href: string; kind: "home" | "section" | "page"; index: number };

/** Menu entries come from the Sections panel (which sections are in the menu) and any pages set to show in it. */
export function useNavItems() {
  const { content, replace } = useContent();
  const items: NavItem[] = [
    { label: "Home", href: "/", kind: "home", index: -1 },
    ...content.sections.flatMap((s, index) => (s.nav && s.visible ? [{ label: s.label, href: `/${s.id}`, kind: "section" as const, index }] : [])),
    ...content.pages.flatMap((p, index) => (p.showInNav && !p.draft ? [{ label: p.title, href: `/p/${p.slug}`, kind: "page" as const, index }] : [])),
  ];

  /** The entry next to this one (same kind), skipping anything hidden from the menu. */
  const neighbour = (item: NavItem, dir: -1 | 1) => {
    if (item.kind === "home") return undefined;
    const same = items.filter((n) => n.kind === item.kind);
    const at = same.findIndex((n) => n.href === item.href);
    return at < 0 ? undefined : same[at + dir];
  };

  const canMove = (item: NavItem, dir: -1 | 1) => !!neighbour(item, dir);

  /** Swap a menu entry with its neighbour. */
  const moveItem = (item: NavItem, dir: -1 | 1) => {
    const other = neighbour(item, dir);
    const me = items.find((n) => n.href === item.href);
    if (!other || !me) return;
    replace((c) => {
      const next = structuredClone(c);
      const arr = (me.kind === "section" ? next.sections : next.pages) as unknown[];
      [arr[me.index], arr[other.index]] = [arr[other.index], arr[me.index]];
      return next;
    });
  };

  return Object.assign(items, { moveItem, canMove });
}
