"use client";

import { useContent } from "./edit/ContentProvider";

export type NavItem = { label: string; href: string; kind: "home" | "section" | "page"; index: number };

/** Menu entries come from the Sections panel (which sections are in the menu) and any pages set to show in it. */
export function useNavItems() {
  const { content, replace } = useContent();
  const home: NavItem = { label: "Home", href: "/", kind: "home", index: -1 };
  const rest: NavItem[] = [
    ...content.sections.flatMap((s, index) => (s.nav && s.visible ? [{ label: s.label, href: `/${s.id}`, kind: "section" as const, index }] : [])),
    ...content.pages.flatMap((p, index) => (p.showInNav && !p.draft ? [{ label: p.title, href: `/p/${p.slug}`, kind: "page" as const, index }] : [])),
  ];
  const order = content.menuOrder ?? [];
  const rank = (n: NavItem) => {
    const r = order.indexOf(n.href);
    return r < 0 ? 1e6 + rest.indexOf(n) : r;
  };
  const items: NavItem[] = [home, ...[...rest].sort((a, b) => rank(a) - rank(b))];

  /** The entry next to this one in the menu, sections and pages alike. */
  const neighbour = (item: NavItem, dir: -1 | 1) => {
    if (item.kind === "home") return undefined;
    const at = items.findIndex((n) => n.href === item.href);
    const o = items[at + dir];
    return at < 0 || !o || o.kind === "home" ? undefined : o;
  };

  const canMove = (item: NavItem, dir: -1 | 1) => !!neighbour(item, dir);

  /** Swap a menu entry with its neighbour. */
  const moveItem = (item: NavItem, dir: -1 | 1) => {
    const other = neighbour(item, dir);
    if (!other) return;
    replace((c) => {
      const next = structuredClone(c);
      const hrefs = items.filter((n) => n.kind !== "home").map((n) => n.href);
      const i = hrefs.indexOf(item.href);
      const j = hrefs.indexOf(other.href);
      [hrefs[i], hrefs[j]] = [hrefs[j], hrefs[i]];
      // keep entries that are hidden from the menu where they were
      next.menuOrder = [...hrefs, ...(c.menuOrder ?? []).filter((h) => !hrefs.includes(h))];
      if (item.kind === "section" && other.kind === "section") {
        const arr = next.sections;
        [arr[item.index], arr[other.index]] = [arr[other.index], arr[item.index]];
      }
      return next;
    });
  };

  return Object.assign(items, { moveItem, canMove });
}
