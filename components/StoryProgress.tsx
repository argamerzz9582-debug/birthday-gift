"use client";

import { useEffect, useRef, useState } from "react";

const CHAPTERS = [
  { id: "hero", label: "The beginning" },
  { id: "letter", label: "A letter for you" },
  { id: "reasons", label: "Why you" },
  { id: "gallery", label: "Our memories" },
  { id: "timeline", label: "Our journey" },
  { id: "distance", label: "Across the miles" },
  { id: "reunion", label: "When we meet" },
  { id: "wishes", label: "Birthday wishes" },
  { id: "surprise", label: "A little surprise" },
  { id: "closing", label: "Until next time" },
];

export default function StoryProgress() {
  const fillRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [chapter, setChapter] = useState(CHAPTERS[0].label);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const nextPercent = scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 0;
        setPercent(Math.max(0, Math.min(100, nextPercent)));
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${nextPercent / 100})`;

        let current = CHAPTERS[0].label;
        for (const item of CHAPTERS) {
          const section = document.getElementById(item.id);
          if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.42) current = item.label;
        }
        setChapter(current);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="story-progress" role="group" aria-label="Story progress">
      <div className="story-progress__topline">
        <span className="story-progress__chapter" aria-live="polite">{chapter}</span>
        <span className="story-progress__percent">{percent}%</span>
      </div>
      <div
        className="story-progress__track"
        role="progressbar"
        aria-label="Birthday story reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="story-progress__fill" ref={fillRef} />
      </div>
    </div>
  );
}
