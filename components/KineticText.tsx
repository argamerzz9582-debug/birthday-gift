"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type KineticTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  exitAtTop?: boolean;
};

/**
 * Animates a single, readable text node as it enters the viewport. Keeping the
 * phrase intact lets headings wrap naturally and remain easy for assistive
 * technology to pronounce.
 */
export default function KineticText({
  text,
  as = "span",
  className = "",
  delay = 0,
  exitAtTop = false,
}: KineticTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(node, { opacity: 1, y: 0, rotation: 0, scale: 1 });
      return;
    }

    const from = { opacity: 0, y: 24, rotation: -2, scale: 0.96 };
    gsap.set(node, from);

    let hasEnteredOnce = false;

    const show = (withDelay: boolean) => {
      gsap.to(node, {
        opacity: 1,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.72,
        ease: "back.out(1.8)",
        delay: withDelay ? delay / 1000 : 0,
        overwrite: true,
      });
      hasEnteredOnce = true;
    };

    const hide = (bounceOut = false) => {
      gsap.to(node, {
        opacity: 0,
        y: bounceOut ? -20 : 24,
        rotation: bounceOut ? -1.5 : -2,
        scale: bounceOut ? 0.98 : 0.96,
        duration: bounceOut ? 0.48 : 0.4,
        ease: bounceOut ? "back.in(1.8)" : "power1.in",
        overwrite: true,
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 88%",
      end: exitAtTop ? "top top" : "bottom 10%",
      onEnter: () => show(!hasEnteredOnce),
      onEnterBack: () => show(false),
      onLeave: () => hide(exitAtTop),
      onLeaveBack: () => hide(),
    });

    return () => {
      trigger.kill();
      gsap.killTweensOf(node);
    };
  }, [text, delay, exitAtTop]);

  const Tag = as as any;

  return (
    <Tag ref={ref} className={`kinetic-text ${className}`.trim()}>
      {text}
    </Tag>
  );
}
