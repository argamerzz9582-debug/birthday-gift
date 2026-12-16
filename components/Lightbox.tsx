"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { TouchEvent } from "react";
import { createPortal } from "react-dom";
import FocusTrap from "focus-trap-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import PhotoFrame from "./PhotoFrame";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons";
import { getLenis } from "./lenis-singleton";
import { getPhotoLayoutId } from "./photo-layout";
import type { Photo } from "@/data/content";

type LightboxProps = {
  photos: Photo[];
  activeIndex: number | null;
  modalActive: boolean;
  pageActive: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  onExitComplete: () => void;
  onAfterClose: () => void;
};

export default function Lightbox({
  photos,
  activeIndex,
  modalActive,
  pageActive,
  onClose,
  onNavigate,
  onExitComplete,
  onAfterClose,
}: LightboxProps) {
  const portalRoot = typeof document === "undefined" ? null : document.body;
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pageActiveRef = useRef(pageActive);
  const photo = activeIndex === null ? null : photos[activeIndex] ?? null;
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    pageActiveRef.current = pageActive;
  }, [pageActive]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches.item(0);
    touchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches.item(0);
    touchStartRef.current = null;
    if (!start || !touch || activeIndex === null || photos.length < 2) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) return;

    const direction = deltaX < 0 ? 1 : -1;
    onNavigate((activeIndex + direction + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!modalActive || !portalRoot) return;

    const background = document.querySelector<HTMLElement>("[data-page-background]");
    const previousInert = background?.inert ?? false;
    const previousAriaHidden = background?.getAttribute("aria-hidden");
    const previousOverflow = document.body.style.overflow;

    if (background) {
      background.inert = true;
      background.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "hidden";
    getLenis()?.stop();

    return () => {
      if (background) {
        if (pageActiveRef.current) {
          background.inert = previousInert;
          if (previousAriaHidden == null) background.removeAttribute("aria-hidden");
          else background.setAttribute("aria-hidden", previousAriaHidden);
        } else {
          background.inert = true;
          background.setAttribute("aria-hidden", "true");
        }
      }
      document.body.style.overflow = previousOverflow;
      getLenis()?.start();
      window.requestAnimationFrame(onAfterClose);
    };
  }, [modalActive, onAfterClose, portalRoot]);

  useEffect(() => {
    if (activeIndex === null || !portalRoot) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate((activeIndex + 1) % photos.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, onClose, onNavigate, photos.length, portalRoot]);

  if (!portalRoot) return null;

  return createPortal(
    <AnimatePresence initial={false} onExitComplete={onExitComplete}>
      {photo && activeIndex !== null ? (
        <motion.div
          key="memory-lightbox"
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: "easeOut" }}
          onClick={onClose}
        >
          <FocusTrap
            active={modalActive}
            focusTrapOptions={{
              initialFocus: () => closeRef.current ?? undefined,
              fallbackFocus: () => stageRef.current ?? undefined,
              clickOutsideDeactivates: false,
              escapeDeactivates: false,
              returnFocusOnDeactivate: false,
            }}
          >
            <div
              ref={stageRef}
              className="lightbox__stage"
              role="dialog"
              aria-modal="true"
              aria-label={`Photo: ${photo.caption || photo.alt}`}
              tabIndex={-1}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                className="btn btn--icon btn--ghost lightbox__close"
                onClick={onClose}
                data-tooltip="Close (Esc)"
                aria-label="Close photo gallery"
              >
                <CloseIcon />
              </button>

              <button
                type="button"
                className="btn btn--icon btn--ghost lightbox__nav lightbox__nav--prev"
                onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
                data-tooltip="Previous photo"
                aria-label="View previous photo"
              >
                <ChevronLeftIcon />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={getPhotoLayoutId(photo, activeIndex)}
                  layoutId={getPhotoLayoutId(photo, activeIndex)}
                  className="lightbox__shared"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={() => {
                    touchStartRef.current = null;
                  }}
                  initial={prefersReducedMotion ? false : { opacity: 0.92, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.9, scale: 0.985 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 290, damping: 30 }
                  }
                >
                  <PhotoFrame photo={photo} className="lightbox__frame" priority sizes="92vw" />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                className="btn btn--icon btn--ghost lightbox__nav lightbox__nav--next"
                onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                data-tooltip="Next photo"
                aria-label="View next photo"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </FocusTrap>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    portalRoot
  );
}
