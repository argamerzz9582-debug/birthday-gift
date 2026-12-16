"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import WeddingCountdown from "./WeddingCountdown";
import KineticText from "./KineticText";
import type { TimelineEvent } from "@/data/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type TimelineProps = {
  events: TimelineEvent[];
  subtitle: string;
  title: string;
  weddingDateISO: string;
  countdownMessage: string;
  nextChapter: {
    label: string;
    title: string;
    description: string;
  };
};

export default function Timeline({
  events,
  subtitle,
  title,
  weddingDateISO,
  countdownMessage,
  nextChapter,
}: TimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const progress = progressRef.current;
    if (!list || !progress) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from(list.querySelectorAll<HTMLElement>(".timeline__dot"));

    if (prefersReduced) {
      gsap.set(progress, { scaleX: 1, scaleY: 1 });
      gsap.set(dots, { scale: 1 });
      return;
    }

    gsap.set(progress, { scaleX: 0, scaleY: 0 });
    gsap.set(dots, { scale: 0 });

    const drawTrigger = ScrollTrigger.create({
      trigger: list,
      start: "top 75%",
      end: "bottom 65%",
      scrub: true,
      onUpdate: (self) => {
        gsap.set(progress, { scaleX: self.progress, scaleY: self.progress });
      },
    });

    const dotTriggers = dots.map((dot) =>
      ScrollTrigger.create({
        trigger: dot,
        start: "top 85%",
        end: "bottom 10%",
        onEnter: () => gsap.to(dot, { scale: 1, duration: 0.5, ease: "back.out(2.4)", overwrite: true }),
        onEnterBack: () => gsap.to(dot, { scale: 1, duration: 0.5, ease: "back.out(2.4)", overwrite: true }),
        onLeave: () => gsap.to(dot, { scale: 0, duration: 0.3, ease: "power1.in", overwrite: true }),
        onLeaveBack: () => gsap.to(dot, { scale: 0, duration: 0.3, ease: "power1.in", overwrite: true }),
      })
    );

    return () => {
      drawTrigger.kill();
      dotTriggers.forEach((trigger) => trigger.kill());
    };
  }, [events]);

  return (
    <section className="section section--sun" id="timeline" aria-label={title}>
      <Reveal as="p" className="section__eyebrow">
        {subtitle}
      </Reveal>
      <h2 className="section__title">
        <KineticText text={title} />
      </h2>

      <div className="timeline__highlights">
        <Reveal as="div" variant="pop" className="timeline__countdown-reveal">
          <WeddingCountdown targetDateISO={weddingDateISO} message={countdownMessage} />
        </Reveal>

        <Reveal as="article" variant="pop" delay={100} className="timeline__chapter-card">
          <span className="timeline__chapter-label">{nextChapter.label}</span>
          <h3 className="timeline__chapter-title">{nextChapter.title}</h3>
          <p className="timeline__chapter-copy">{nextChapter.description}</p>
        </Reveal>
      </div>

      <div className="timeline-track">
        <div className="timeline__progress" ref={progressRef} aria-hidden="true" />
        <ol className="timeline" ref={listRef}>
          {events.map((event, index) => (
            <li key={`${event.date}-${index}`} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <span className="timeline__date">{event.date}</span>
              <h3 className="timeline__title">{event.title}</h3>
              <p className="timeline__desc">{event.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
