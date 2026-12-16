"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import PhotoFrame from "./PhotoFrame";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import KineticText from "./KineticText";
import { getPhotoLayoutId } from "./photo-layout";
import { STORY_RESET_EVENT } from "./story-reset";
import type { Photo } from "@/data/content";

type GalleryProps = {
  photos: Photo[];
  pageActive: boolean;
};

export default function Gallery({ photos, pageActive }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalActive, setModalActive] = useState(false);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusRef = useRef(true);
  const prefersReducedMotion = useReducedMotion();

  const openPhoto = (index: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    restoreFocusRef.current = true;
    setActiveIndex(index);
    setModalActive(true);
  };

  const closePhoto = useCallback(() => setActiveIndex(null), []);
  const handleExitComplete = useCallback(() => setModalActive(false), []);
  const restoreOpenerFocus = useCallback(() => {
    if (restoreFocusRef.current) openerRef.current?.focus();
  }, []);
  const navigate = useCallback(
    (index: number) => setActiveIndex((current) => (current === null ? current : index)),
    []
  );

  useEffect(() => {
    const resetGallery = () => {
      restoreFocusRef.current = false;
      setActiveIndex(null);
      setModalActive(false);
    };
    window.addEventListener(STORY_RESET_EVENT, resetGallery);
    return () => window.removeEventListener(STORY_RESET_EVENT, resetGallery);
  }, []);

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 290, damping: 30, mass: 0.82 };

  return (
    <section className="section section--turquoise" id="gallery" aria-label="Memory gallery">
      <Reveal as="p" className="section__eyebrow">
        Our little album
      </Reveal>
      <h2 className="section__title">
        <KineticText text="Memory Gallery" />
      </h2>

      <div className="gallery__grid">
        {photos.map((photo, index) => {
          const layoutId = getPhotoLayoutId(photo, index);
          return (
            <Reveal as="div" variant="pop" key={layoutId} delay={index * 60} className="gallery__slot">
              <button
                type="button"
                className="gallery__item"
                onClick={(event) => openPhoto(index, event.currentTarget)}
                aria-label={`Open photo: ${photo.caption || photo.alt}`}
              >
                <motion.div layoutId={layoutId} className="gallery__shared" transition={transition}>
                  <PhotoFrame photo={photo} sizes="(min-width: 860px) 400px, 45vw" />
                </motion.div>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Lightbox
        photos={photos}
        activeIndex={activeIndex}
        modalActive={modalActive}
        pageActive={pageActive}
        onClose={closePhoto}
        onNavigate={navigate}
        onExitComplete={handleExitComplete}
        onAfterClose={restoreOpenerFocus}
      />
    </section>
  );
}
