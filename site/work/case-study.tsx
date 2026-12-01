"use client";

import { Badge } from "@keystonepzjr/marketing-design-system/badge";
import { Bars } from "@keystonepzjr/marketing-design-system/bars";
import { Button } from "@keystonepzjr/marketing-design-system/button";
import { Checks } from "@keystonepzjr/marketing-design-system/checks";
import { Contents } from "@keystonepzjr/marketing-design-system/contents";
import { Facts } from "@keystonepzjr/marketing-design-system/facts";
import { Photo } from "@keystonepzjr/marketing-design-system/photo";
import { Quote } from "@keystonepzjr/marketing-design-system/quote";
import { Tile } from "@keystonepzjr/marketing-design-system/shape";
import { Stats } from "@keystonepzjr/marketing-design-system/stats";
import { StudyCard } from "@keystonepzjr/marketing-design-system/study-card";
import { Viewer } from "@keystonepzjr/marketing-design-system/viewer";
import { Fragment, useState } from "react";
import {
  CASE_STUDIES,
  type CaseStudy,
  SECTIONS,
  STACK_LOOK,
  type StackId,
  STUDY,
  WORK,
} from "./content";
import { WorkShell } from "./shell";

const STACK = Object.keys(STACK_LOOK) as StackId[];
const LABEL = Object.fromEntries(SECTIONS.map(({ id, label }) => [id, label])) as Record<
  (typeof SECTIONS)[number]["id"],
  string
>;

/** A business's story: who they are over their photograph, the figures, then the story in six
    sections with their contents beside them, their website live in the viewer at its end and the
    next story under it. */
export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const [live, setLive] = useState<number | null>(null);
  const at = CASE_STUDIES.findIndex((each) => each.slug === study.slug);
  const next = CASE_STUDIES[(at + 1) % CASE_STUDIES.length]!;
  const { intro, overview, business, shift, funnel, stack, result } = study;
  return (
    <WorkShell
      close={
        <p className="ks-h2 work-close__line">
          {STUDY.line.map((part, index) => (
            <Fragment key={index}>
              {index > 0 ? " " : null}
              {typeof part === "string" ? (
                part
              ) : (
                <Badge hue={part.hue} shape={part.shape} size="inline">
                  {part.label}
                </Badge>
              )}
            </Fragment>
          ))}
        </p>
      }
      placeholder={STUDY.placeholder}
    >
      <article className="study" data-hue={study.hue}>
        <header className="study-head">
          <div className="study-head__text">
            <Button variant="ghost" size="sm" icon="chevron-left" href="/our-work">
              {STUDY.back}
            </Button>
            <p className="ks-meta work-eyebrow">{study.category}</p>
            <h1 className="ks-h2 study-head__h1">{study.h1}</h1>
            <Facts facts={study.facts} />
            <ul className="study-services" aria-label={STUDY.services}>
              {study.services.map((service) => (
                <li key={service.label}>
                  <Badge hue={service.hue} shape={service.shape}>
                    {service.label}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="ks-ground study-head__shot"
            data-ground="full"
            data-hue={study.hue}
            data-lattice
            data-quiet
          >
            <Photo
              className="study-head__photo"
              src={study.photos.header.src}
              alt={study.photos.header.alt}
              eager
            />
          </div>
        </header>

        <section className="study-intro" aria-labelledby="study-intro">
          <h2 id="study-intro" className="ks-title">
            {intro.period}
          </h2>
          <Stats stats={intro.stats} note={intro.note} />
        </section>

        <div className="study-body">
          <div className="study-rail">
            <Contents items={SECTIONS} />
          </div>
          <div className="study-sections">
            <section id="overview" className="study-section">
              <h2 className="ks-h2">{LABEL.overview}</h2>
              <p className="ks-lead">{overview.body}</p>
              <Checks items={overview.items} hue={study.hue} />
              <Stats stats={overview.stats} columns={3} />
            </section>

            <section id="business" className="study-section">
              <h2 className="ks-h2">{business.h2}</h2>
              {business.body.map((paragraph) => (
                <p key={paragraph} className="study-text">
                  {paragraph}
                </p>
              ))}
              <div className="study-pair">
                <Quote quote={business.quote} by={business.by} />
                <Photo
                  className="study-pair__photo"
                  src={study.photos.studio.src}
                  alt={study.photos.studio.alt}
                />
              </div>
            </section>

            <section id="shift" className="study-section" aria-labelledby="study-shift">
              <h2 id="study-shift" className="ks-sr">
                {LABEL.shift}
              </h2>
              <div className="study-shift">
                <div className="ks-ground study-shift__side" data-ground="white" data-edge>
                  <h3 className="ks-title">{shift.before.label}</h3>
                  <Stats stats={shift.before.stats} columns={2} size="sm" />
                  <Checks items={shift.before.lines} mark="dash" />
                </div>
                <div
                  className="ks-ground study-shift__side"
                  data-ground="full"
                  data-hue={study.hue}
                  data-lattice
                  data-quiet
                  data-edge
                >
                  <Badge hue={study.hue} className="study-shift__tag">
                    {shift.tag}
                  </Badge>
                  <h3 className="ks-title">{shift.after.label}</h3>
                  <Stats stats={shift.after.stats} columns={2} size="sm" />
                  <Checks items={shift.after.lines} hue={study.hue} />
                </div>
              </div>
            </section>

            <section id="funnel" className="study-section">
              <h2 className="ks-h2">{funnel.h2}</h2>
              <p className="ks-lead">{funnel.lead}</p>
              <Bars rows={funnel.rows} hue={study.hue} />
              <p className="ks-meta study-note">{funnel.note}</p>
            </section>

            <section id="stack" className="study-section">
              <h2 className="ks-h2">{stack.h2}</h2>
              <p className="ks-lead">{stack.lead}</p>
              <ul className="study-stack">
                {STACK.map((id) => (
                  <li key={id} className="study-stack__cell">
                    <Tile
                      shape={STACK_LOOK[id].shape}
                      hue={STACK_LOOK[id].hue}
                      icon={STACK_LOOK[id].icon}
                    />
                    <h3 className="ks-title">{stack.cells[id].title}</h3>
                    <p className="study-text">{stack.cells[id].body}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="result" className="study-section">
              <Photo
                className="study-result__photo"
                src={study.photos.result.src}
                alt={study.photos.result.alt}
              />
              <Quote size="lg" quote={result.quote} by={result.by} />
              <h2 className="ks-h2">{result.h2}</h2>
              {result.body.map((paragraph) => (
                <p key={paragraph} className="study-text">
                  {paragraph}
                </p>
              ))}
              <div className="work-actions work-actions--start">
                <Button
                  variant="ink"
                  icon="expand"
                  onClick={() => {
                    setLive(0);
                  }}
                >
                  {STUDY.live}
                </Button>
                <Button variant="ghost" href={study.url} after="arrow-up-right">
                  {STUDY.out}
                </Button>
              </div>
            </section>
          </div>
        </div>

        <section className="study-more" aria-labelledby="study-more">
          <h2 id="study-more" className="ks-title">
            {STUDY.more}
          </h2>
          <StudyCard
            study={next.card}
            href={`/case-studies/${next.slug}`}
            cta={WORK.stories.cta}
            hue={next.hue}
          />
        </section>
      </article>

      <Viewer
        sites={[{ name: study.name, url: study.url }]}
        at={live}
        onAt={setLive}
        title={WORK.gallery.title}
      />
    </WorkShell>
  );
}
