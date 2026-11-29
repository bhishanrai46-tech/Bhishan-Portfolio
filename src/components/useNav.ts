"use client";

import { useCallback } from "react";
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

  /** Swap a menu entry with the neighbouring entry of the same kind (hidden ones are skipped). */
  const moveItem = useCallback(
    (item: NavItem, dir: -1 | 1) => {
      const same = items.filter((n) => n.kind === item.kind);
      const other = same[same.indexOf(item) + dir];
      if (!other || item.kind === "home") return;
      replace((c) => {
        const next = structuredClone(c);
        const arr = (item.kind === "section" ? next.sections : next.pages) as unknown[];
        [arr[item.index], arr[other.index]] = [arr[other.index], arr[item.index]];
        return next;
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [content, replace],
  );

  const canMove = (item: NavItem, dir: -1 | 1) => {
    const same = items.filter((n) => n.kind === item.kind);
    return item.kind !== "home" && !!same[same.indexOf(item) + dir];
  };

  return Object.assign(items, { moveItem, canMove });
}
