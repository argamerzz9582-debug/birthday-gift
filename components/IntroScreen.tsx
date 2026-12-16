"use client";

import { useContext, useEffect, useRef, useState } from "react";
import FocusTrap from "focus-trap-react";
import { gsap } from "gsap";
import { GiftIcon } from "./icons";
import { getLenis } from "./lenis-singleton";
import { StageActiveContext } from "./StageTransition";
import { playGiftOpen } from "./sound-effects";

type IntroScreenProps = {
  partnerName: string;
  onOpened: () => void;
};

const BURST_SYMBOLS = ["✦", "◇", "✧", "✦", "·", "◇", "✧", "·"];

export default function IntroScreen({ partnerName, onOpened }: IntroScreenProps) {
  const [closing, setClosing] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const giftRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const busyRef = useRef(false);
  const idleTweenRef = useRef<gsap.core.Timeline | null>(null);
  const isStageActive = useContext(StageActiveContext);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const symbol = root.querySelector(".intro__gift-symbol");
    const title = root.querySelector(".intro__title");
    const subtitle = root.querySelector(".intro__subtitle");
    const button = root.querySelector(".intro__button");

    if (prefersReduced) {
      gsap.set([symbol, title, subtitle, button], { opacity: 1, y: 0, scale: 1 });
      return;
    }

    gsap.set(symbol, { opacity: 0, y: 18, scale: 0.72, rotation: -8 });
    gsap.set([title, subtitle, button], { opacity: 0, y: 14 });

    const entrance = gsap.timeline({ delay: 0.12 });
    entrance
      .to(symbol, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.7)" })
      .to(title, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.28")
      .to(subtitle, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.28")
      .to(button, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" }, "-=0.24");

    idleTweenRef.current = gsap
      .timeline({ delay: 1.4, repeat: -1, repeatDelay: 0.5 })
      .to(giftRef.current, {
        rotation: -4,
        y: -3,
        duration: 0.8,
        ease: "sine.inOut",
        transformOrigin: "50% 90%",
      })
      .to(giftRef.current, {
        rotation: 4,
        y: 0,
        duration: 0.9,
        ease: "sine.inOut",
        transformOrigin: "50% 90%",
      });

    return () => {
      entrance.kill();
      idleTweenRef.current?.kill();
    };
  }, []);

  const handleOpen = () => {
    if (busyRef.current) return;
    busyRef.current = true;
    playGiftOpen();

    const root = rootRef.current;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !root) {
      setClosing(true);
      window.setTimeout(onOpened, 50);
      return;
    }

    idleTweenRef.current?.kill();
    const burstEls = root.querySelectorAll<HTMLElement>(".intro__burst span");
    const panel = root.querySelectorAll(".intro__title, .intro__subtitle, .intro__button");
    const timeline = gsap.timeline({ onComplete: onOpened });

    timeline
      .to(giftRef.current, { scale: 1.12, duration: 0.18, ease: "power2.out" })
      .to(giftRef.current, { scale: 1, rotation: 0, duration: 0.24, ease: "back.out(1.7)" })
      .addLabel("burst");

    burstEls.forEach((element, index) => {
      const angle = (index / burstEls.length) * Math.PI * 2;
      const distance = 62 + Math.random() * 32;
      timeline
        .to(
          element,
          {
            opacity: 1,
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance - 22,
            rotation: (Math.random() - 0.5) * 40,
            scale: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          `burst+=${index * 0.035}`
        )
        .to(element, { opacity: 0, duration: 0.28, ease: "power1.in" }, ">-0.08");
    });

    timeline
      .to(panel, { opacity: 0, y: -8, duration: 0.24, ease: "power2.in", stagger: 0.03 }, "-=0.36")
      .add(() => setClosing(true))
      .to(root, { opacity: 0, scale: 1.015, duration: 0.32, ease: "power2.inOut" }, "-=0.02");
  };

  return (
    <FocusTrap
      active={isStageActive}
      focusTrapOptions={{
        initialFocus: () => buttonRef.current ?? undefined,
        fallbackFocus: () => rootRef.current ?? undefined,
        escapeDeactivates: false,
        returnFocusOnDeactivate: false,
      }}
    >
      <div
        ref={rootRef}
        className="intro"
        data-closing={closing}
        role="dialog"
        aria-modal="true"
        aria-labelledby="intro-title"
        aria-describedby="intro-subtitle"
        tabIndex={-1}
      >
        <span className="intro__gift-symbol" aria-hidden="true" ref={giftRef}>
          🎁
        </span>
        <h1 className="intro__title" id="intro-title">
          Happy birthday, <br /> {partnerName}
        </h1>
        <p className="intro__subtitle" id="intro-subtitle">
          There&apos;s a little gift I want to show you.
        </p>

        <button ref={buttonRef} type="button" className="btn btn--primary intro__button" onClick={handleOpen}>
          <GiftIcon className="intro__gift" />
          Open your gift
        </button>

        <div className="intro__burst" aria-hidden="true">
          {BURST_SYMBOLS.map((symbol, index) => (
            <span key={index}>{symbol}</span>
          ))}
        </div>
      </div>
    </FocusTrap>
  );
}
