"use client";

import { ArrowDown, Download, MapPin } from "lucide-react";
import { Media } from "./Media";
import { Reveal } from "./Reveal";
import { T } from "./edit/T";
import { ELink } from "./edit/ELink";
import { useContent } from "./edit/ContentProvider";

export function Hero() {
  const { content } = useContent();
  const { site, labels } = content;
  return (
    <section id="home" className="on-dark relative flex items-center overflow-hidden bg-ink pb-14 pt-20 md:min-h-screen md:pb-20 md:pt-28 text-paper">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-6 md:gap-14 md:px-10 lg:grid-cols-[1.35fr_1fr]">
        <div className="order-2 lg:order-1">
          <Reveal>
            <p className="eyebrow flex items-center gap-2 text-bronze">
              <MapPin size={14} aria-hidden /> <T path="site.location" placeholder="Location" />
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 text-[clamp(1.1rem,2vw,1.35rem)] font-normal text-muted-dark">
              <T path="site.name" placeholder="Your name" />
            </h1>
            <p className="display mt-3 text-[clamp(2.5rem,6.2vw,5.6rem)]">
              {site.headline.map((_, i) => (
                <T key={i} path={`site.headline.${i}`} className={`block ${i === 2 ? "text-bronze" : ""}`} placeholder="Headline line" />
              ))}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <T path="site.title" as="p" className="eyebrow mt-7 block text-paper/80" placeholder="Your title" />
            <T path="site.intro" as="p" multiline className="mt-5 block max-w-xl text-lg leading-relaxed text-muted-dark" placeholder="A short introduction" />
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:mt-9">
              <ELink href="/projects" className="col-span-2 flex min-h-12 items-center justify-center bg-bronze px-6 py-3.5 text-center text-sm font-medium text-ink transition-colors hover:bg-paper sm:inline-flex">
                <T path="hero.primary" placeholder="Button" />
              </ELink>
              <ELink href="/about" className="flex min-h-12 items-center justify-center border border-line-dark px-4 py-3.5 text-center text-sm text-paper transition-colors hover:border-paper sm:inline-flex sm:px-6">
                <T path="hero.secondary" placeholder="Button" />
              </ELink>
              <ELink href={site.cv} download className="flex min-h-12 items-center justify-center gap-2 border border-line-dark px-4 py-3.5 text-center text-sm text-paper sm:inline-flex sm:px-6 transition-colors hover:border-paper">
                <Download size={15} aria-hidden /> <T path="labels.downloadCv" placeholder="Button" />
              </ELink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="order-1 mx-auto w-full max-w-[10.5rem] sm:max-w-xs lg:order-2 lg:max-w-none">
          <div className="relative">
            <Media src={site.portrait} path="site.portrait" alt={`Portrait of ${site.name}`} label="Portrait photo" className="aspect-[4/5] w-full" priority sizes="(max-width: 640px) 170px, (max-width: 1024px) 320px, 40vw" />
            <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full border border-bronze" />
          </div>
        </Reveal>
      </div>

      <a href="#explore" aria-label="Scroll to the page list" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-dark transition-colors hover:text-paper md:flex">
        <span className="eyebrow">{labels.scroll}</span>
        <ArrowDown size={16} className="animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
