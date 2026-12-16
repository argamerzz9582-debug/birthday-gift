"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import KineticText from "./KineticText";
import { HeartIcon } from "./icons";
import { playCardFlip } from "./sound-effects";
import { STORY_RESET_EVENT } from "./story-reset";

type ReasonsWhyProps = {
  partnerName: string;
  reasons: string[];
};

export default function ReasonsWhy({ partnerName, reasons }: ReasonsWhyProps) {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  useEffect(() => {
    const resetCards = () => setFlippedIndex(null);
    window.addEventListener(STORY_RESET_EVENT, resetCards);
    return () => window.removeEventListener(STORY_RESET_EVENT, resetCards);
  }, []);

  const toggle = (index: number) => {
    playCardFlip();
    setFlippedIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="section section--coral" id="reasons" aria-label={`Reasons I love ${partnerName}`}>
      <Reveal as="p" className="section__eyebrow" exitAtTop>
        A few reasons
      </Reveal>
      <h2 className="section__title">
        <KineticText text="Why It's You" exitAtTop />
      </h2>
      <Reveal as="p" className="section__lede" exitAtTop>
        Tap a card to flip it.
      </Reveal>

      <ul className="reasons__grid">
        {reasons.map((reason, index) => {
          const isFlipped = flippedIndex === index;
          return (
            <Reveal
              as="li"
              variant="pop"
              key={index}
              delay={index * 80}
              className="reasons__slot"
              exitAtTop
            >
              <button
                type="button"
                className={`reasons__card${isFlipped ? " reasons__card--flipped" : ""}`}
                onClick={() => toggle(index)}
                aria-pressed={isFlipped}
                aria-label={isFlipped ? `Reason ${index + 1}: ${reason}` : `Reveal reason ${index + 1}`}
              >
                <span className="reasons__card-inner">
                  <span className="reasons__card-face reasons__card-face--front">
                    <HeartIcon size={26} className="icon-heartbeat" />
                    <span className="reasons__card-number">Reason #{index + 1}</span>
                  </span>
                  <span className="reasons__card-face reasons__card-face--back">{reason}</span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
