"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";

type StackEntry = {
  key: string;
  node: ReactNode;
};

type StageTransitionProps = {
  /** Changing this triggers a slide from the old content to the new. */
  stageKey: string;
  children: ReactNode;
  zIndex?: number;
};

/** The current stage is the only stage allowed to own keyboard focus. */
export const StageActiveContext = createContext(true);
export const useStageIsActive = () => useContext(StageActiveContext);

/**
 * Keeps the outgoing screen for a brief visual transition while marking it
 * inert and hidden from assistive technology. Focus traps consume the context
 * so only the incoming dialog remains active during that transition.
 */
export default function StageTransition({ stageKey, children, zIndex = 200 }: StageTransitionProps) {
  const [stack, setStack] = useState<StackEntry[]>([{ key: stageKey, node: children }]);
  const nodesRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const prevKeyRef = useRef(stageKey);

  useEffect(() => {
    if (stageKey === prevKeyRef.current) {
      setStack((current) =>
        current.map((entry) => (entry.key === stageKey ? { ...entry, node: children } : entry))
      );
      return;
    }

    const outgoingKey = prevKeyRef.current;
    prevKeyRef.current = stageKey;
    setStack((current) => [...current, { key: stageKey, node: children }]);

    const frame = requestAnimationFrame(() => {
      const outgoingEl = nodesRef.current.get(outgoingKey);
      const incomingEl = nodesRef.current.get(stageKey);
      const cleanup = () => setStack((current) => current.filter((entry) => entry.key !== outgoingKey));

      if (!outgoingEl || !incomingEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        cleanup();
        return;
      }

      gsap.set(incomingEl, { yPercent: 100 });
      gsap.set(outgoingEl, { yPercent: 0 });
      const timeline = gsap.timeline({ onComplete: cleanup });
      timelineRef.current = timeline;
      timeline
        .to(outgoingEl, { yPercent: -100, duration: 0.62, ease: "power3.inOut" }, 0)
        .to(incomingEl, { yPercent: 0, duration: 0.62, ease: "power3.inOut" }, 0);
    });

    return () => {
      cancelAnimationFrame(frame);
      timelineRef.current?.kill();
    };
    // Children belong to the keyed stage; updating them should not restart the slide.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageKey]);

  return (
    <>
      {stack.map((entry) => {
        const isActive = entry.key === stageKey;
        return (
          <StageActiveContext.Provider key={entry.key} value={isActive}>
            <div
              ref={(el) => {
                if (el) nodesRef.current.set(entry.key, el);
                else nodesRef.current.delete(entry.key);
              }}
              aria-hidden={!isActive}
              inert={!isActive}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: isActive ? zIndex + 1 : zIndex,
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              {entry.node}
            </div>
          </StageActiveContext.Provider>
        );
      })}
    </>
  );
}
