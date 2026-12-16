"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import FloatingHearts from "./FloatingHearts";
import Confetti from "./Confetti";
import KineticText from "./KineticText";
import { STORY_RESET_EVENT } from "./story-reset";

type SurpriseProps = {
  intro: string;
  buttons: string[];
  messages: string[];
};

export default function Surprise({ intro, buttons, messages }: SurpriseProps) {
  const [hugTrigger, setHugTrigger] = useState(0);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [activeMessageIndex, setActiveMessageIndex] = useState<number | null>(null);

  useEffect(() => {
    const resetReveal = () => setActiveMessageIndex(null);
    window.addEventListener(STORY_RESET_EVENT, resetReveal);
    return () => window.removeEventListener(STORY_RESET_EVENT, resetReveal);
  }, []);

  const handleReveal = (index: number) => {
    setActiveMessageIndex(index);
    if (index === 0) setHugTrigger((value) => value + 1);
    if (index === 1) setConfettiTrigger((value) => value + 1);
  };

  const activeMessage = activeMessageIndex === null ? "" : messages[activeMessageIndex] ?? "";

  return (
    <section className="section section--pink" id="surprise" aria-label="A little surprise">
      <Reveal as="p" className="section__eyebrow" exitAtTop>
        Before you go
      </Reveal>
      <h2 className="section__title">
        <KineticText text="A Little Surprise" exitAtTop />
      </h2>
      <Reveal as="p" className="section__lede" exitAtTop>
        {intro}
      </Reveal>

      <Reveal as="div" variant="wiggle" delay={100} className="surprise__actions" exitAtTop>
        {buttons.map((label, index) => (
          <button
            type="button"
            key={label}
            className={`btn ${index === 0 ? "btn--primary" : "btn--ghost"}`}
            onClick={() => handleReveal(index)}
            aria-expanded={activeMessageIndex === index}
            aria-controls={activeMessageIndex === null ? undefined : "surprise-message"}
          >
            {label}
          </button>
        ))}
      </Reveal>

      {activeMessage ? (
        <Reveal
          as="div"
          key={activeMessageIndex}
          id="surprise-message"
          className="secret"
          role="status"
          aria-live="polite"
          exitAtTop
        >
          {activeMessage}
        </Reveal>
      ) : null}

      <FloatingHearts trigger={hugTrigger} />
      <Confetti trigger={confettiTrigger} />
    </section>
  );
}
