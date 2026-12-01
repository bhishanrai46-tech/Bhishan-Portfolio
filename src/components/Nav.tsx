"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Download, Menu, X } from "lucide-react";
import { ELink } from "./edit/ELink";
import { useContent } from "./edit/ContentProvider";
import { useNavItems } from "./useNav";

export function Nav() {
  const { content, editing } = useContent();
  const items = useNavItems();
  const { site, labels } = content;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open || pathname !== "/" ? "border-b border-line-dark bg-ink/90 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="/" className="display inline-flex min-h-11 items-center text-2xl text-paper" aria-label={`${site.name}, home`}>
          {site.shortName}
          <span className="text-bronze">.</span>
        </a>

        {(() => {
          const cur = items.find((n) => n.href !== "/" && (pathname === n.href || pathname.startsWith(`${n.href}/`)));
          return cur ? <span className="eyebrow min-w-0 flex-1 truncate px-3 text-center text-paper/80 lg:hidden">{cur.label}</span> : null;
        })()}

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {items.map((n) => {
            const on = n.href === "/" ? pathname === "/" : pathname === n.href || pathname.startsWith(`${n.href}/`);
            return (
              <span key={n.href} className="relative">
                <a
                  href={n.href}
                  aria-current={on ? "page" : undefined}
                  className={`text-sm transition-colors hover:text-paper ${on ? "text-paper" : "text-muted-dark"}`}
                >
                  {n.label}
                </a>
                {editing && n.kind !== "home" && (
                  <span data-creator-ui className="absolute left-1/2 top-full mt-2 flex -translate-x-1/2 border border-white/25 bg-[#0b0c0d]">
                    <button type="button" aria-label={`Move ${n.label} earlier`} disabled={!items.canMove(n, -1)} onClick={() => items.moveItem(n, -1)} className="px-1.5 py-1 text-white hover:bg-[#c8956a] hover:text-[#0b0c0d] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white">
                      <ChevronLeft size={14} />
                    </button>
                    <button type="button" aria-label={`Move ${n.label} later`} disabled={!items.canMove(n, 1)} onClick={() => items.moveItem(n, 1)} className="px-1.5 py-1 text-white hover:bg-[#c8956a] hover:text-[#0b0c0d] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white">
                      <ChevronRight size={14} />
                    </button>
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ELink
            href={site.cv}
            download
            className="hidden items-center gap-2 border border-bronze px-4 py-2 text-sm text-paper transition-colors hover:bg-bronze hover:text-ink sm:inline-flex"
          >
            <Download size={15} aria-hidden /> {labels.downloadCv}
          </ELink>
          <button type="button" className="-mr-2 p-3 text-paper lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

    </header>
      {open && (
        <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink px-6 pb-24 pt-2 lg:hidden">
          <ul>
            {items.map((n) => (
              <li key={n.href} className="flex items-center justify-between border-b border-line-dark/70">
                <a href={n.href} onClick={() => setOpen(false)} aria-current={n.href === pathname ? "page" : undefined} className={`block min-h-12 flex-1 py-3 text-lg ${n.href === pathname ? "text-bronze" : "text-paper"}`}>
                  {n.label}
                </a>
                {editing && n.kind !== "home" && (
                  <span data-creator-ui className="flex gap-1">
                    <button type="button" aria-label={`Move ${n.label} earlier`} disabled={!items.canMove(n, -1)} onClick={() => items.moveItem(n, -1)} className="flex h-11 w-11 items-center justify-center border border-white/25 text-white disabled:opacity-30">
                      <ChevronUp size={16} />
                    </button>
                    <button type="button" aria-label={`Move ${n.label} later`} disabled={!items.canMove(n, 1)} onClick={() => items.moveItem(n, 1)} className="flex h-11 w-11 items-center justify-center border border-white/25 text-white disabled:opacity-30">
                      <ChevronDown size={16} />
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ul>
          {!editing && (
            <a href={site.cv} download className="mt-6 flex min-h-12 items-center justify-center gap-2 border border-bronze px-5 text-sm text-paper">
              <Download size={16} aria-hidden /> {labels.downloadCv}
            </a>
          )}
        </nav>
      )}
    </>
  );
}
