"use client";

import { Button } from "@keystonepzjr/marketing-design-system/button";
import { Gallery } from "@keystonepzjr/marketing-design-system/gallery";
import { StudyCard } from "@keystonepzjr/marketing-design-system/study-card";
import { Viewer } from "@keystonepzjr/marketing-design-system/viewer";
import { useState, useSyncExternalStore } from "react";
import { launch } from "@/site/console";
import { CASE_STUDIES, GALLERY, WORK } from "./content";
import { WorkShell } from "./shell";

const unsubscribed = () => () => {};

/** The site `?gallery=N` asks for, by index: an empty N is the first, one out of range none. */
function asked(search: string): number | null {
  const value = new URLSearchParams(search).get("gallery");
  if (value === null) return null;
  const n = value === "" ? 1 : Number.parseInt(value, 10);
  return n >= 1 && n <= GALLERY.length ? n - 1 : null;
}

/** Our work: the line, the three stories as cards, and the websites as a mosaic that opens each
    one live in the viewer. `?gallery=N` opens the Nth site on arrival, and comes off the address
    once the visitor pages or shuts the viewer. */
export function OurWork() {
  const arrival = useSyncExternalStore(
    unsubscribed,
    () => asked(window.location.search),
    () => null,
  );
  const [picked, setPicked] = useState<number | null>();
  const at = picked === undefined ? arrival : picked;
  const pick = (next: number | null) => {
    setPicked(next);
    const url = new URL(window.location.href);
    if (!url.searchParams.has("gallery")) return;
    url.searchParams.delete("gallery");
    window.history.replaceState(window.history.state, "", url);
  };
  return (
    <WorkShell
      close={<h2 className="ks-h1 work-close__title">{WORK.close.h2}</h2>}
      placeholder={WORK.close.placeholder}
    >
      <section className="work-fold">
        <p className="ks-meta work-eyebrow">{WORK.title}</p>
        <h1 className="ks-h1 work-fold__h1">{WORK.h1}</h1>
        <p className="ks-lead work-fold__lead">{WORK.lead}</p>
        <div className="work-actions">
          <Button
            variant="hue"
            hue="blue"
            shape="circle"
            size="lg"
            onClick={(event) => {
              launch(WORK.build.prompt, event.currentTarget, "site_hero");
            }}
          >
            {WORK.build.label}
          </Button>
          <Button variant="ghost" size="lg" href="#gallery">
            {WORK.gallery.jump}
          </Button>
        </div>
      </section>

      <section className="work-section" aria-labelledby="work-stories">
        <header className="work-head">
          <h2 id="work-stories" className="ks-h2">
            {WORK.stories.h2}
          </h2>
          <p className="ks-lead">{WORK.stories.lead}</p>
        </header>
        <div className="work-studies">
          {CASE_STUDIES.map((study, index) => (
            <StudyCard
              key={study.slug}
              study={study.card}
              href={`/case-studies/${study.slug}`}
              cta={WORK.stories.cta}
              hue={study.hue}
              flip={index % 2 === 1}
              eager={index === 0}
            />
          ))}
        </div>
      </section>

      <section id="gallery" className="work-section" aria-labelledby="work-gallery">
        <header className="work-head">
          <h2 id="work-gallery" className="ks-h2">
            {WORK.gallery.h2}
          </h2>
          <p className="ks-lead">{WORK.gallery.lead}</p>
          <Button
            icon="expand"
            onClick={() => {
              pick(0);
            }}
          >
            {WORK.gallery.open}
          </Button>
        </header>
        <Gallery sites={GALLERY} onOpen={pick} openLabel={WORK.gallery.view} />
      </section>

      <Viewer sites={GALLERY} at={at} onAt={pick} title={WORK.gallery.title} />
    </WorkShell>
  );
}
