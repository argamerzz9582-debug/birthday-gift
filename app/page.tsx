"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { content } from "@/data/content";
import { getLenis } from "@/components/lenis-singleton";
import StageTransition from "@/components/StageTransition";
import LoadingScreen from "@/components/LoadingScreen";
import PinScreen from "@/components/PinScreen";
import IntroScreen from "@/components/IntroScreen";
import Hero from "@/components/Hero";
import LoveLetter from "@/components/LoveLetter";
import ReasonsWhy from "@/components/ReasonsWhy";
import Gallery from "@/components/Gallery";
import Timeline from "@/components/Timeline";
import Distance from "@/components/Distance";
import ReunionList from "@/components/ReunionList";
import Wishes from "@/components/Wishes";
import Surprise from "@/components/Surprise";
import Closing from "@/components/Closing";
import MusicPlayer from "@/components/MusicPlayer";
import FloatingHearts from "@/components/FloatingHearts";
import { STORY_RESET_EVENT } from "@/components/story-reset";

type Stage = "loading" | "locked" | "intro" | "main";

export default function Home() {
  const [stage, setStage] = useState<Stage>("loading");
  const [musicHintId, setMusicHintId] = useState(0);
  const [celebrationTrigger, setCelebrationTrigger] = useState(0);
  const initialCelebrationPlayed = useRef(false);
  const closingCelebrationPlayed = useRef(false);
  const nextAfterLoading = useRef<"locked" | "intro">(content.accessPin ? "locked" : "intro");
  const isMain = stage === "main";

  const handleLoadingDone = useCallback(() => setStage(nextAfterLoading.current), []);
  const handleUnlock = useCallback(() => setStage("intro"), []);
  const handleOpened = useCallback(() => {
    setStage("main");
    setMusicHintId((current) => current + 1);
  }, []);

  const handleReplay = useCallback(() => {
    window.dispatchEvent(new Event(STORY_RESET_EVENT));
    setStage("intro");

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const lenis = getLenis();
        if (lenis) {
          lenis.start();
          lenis.scrollTo(0, prefersReducedMotion ? { immediate: true } : { duration: 1.05 });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "instant" : "smooth" });
        }
      });
    });
  }, []);

  useEffect(() => {
    if (!isMain) return;

    if (!initialCelebrationPlayed.current) {
      initialCelebrationPlayed.current = true;
      setCelebrationTrigger((current) => current + 1);
    }

    if (closingCelebrationPlayed.current) return;
    const closingSection = document.getElementById("closing");
    if (!closingSection || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (closingCelebrationPlayed.current || !entries.some((entry) => entry.isIntersecting)) return;
        closingCelebrationPlayed.current = true;
        setCelebrationTrigger((current) => current + 1);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(closingSection);
    return () => observer.disconnect();
  }, [isMain]);

  return (
    <>
      {!isMain ? (
        <StageTransition stageKey={stage}>
          {stage === "loading" ? <LoadingScreen onDone={handleLoadingDone} /> : null}
          {stage === "locked" ? (
            <PinScreen
              pin={content.accessPin}
              hint={content.pinHint}
              onUnlock={handleUnlock}
            />
          ) : null}
          {stage === "intro" ? (
            <IntroScreen partnerName="My Hubby" onOpened={handleOpened} />
          ) : null}
        </StageTransition>
      ) : null}

      <div
        className="page-content"
        data-page-background
        inert={!isMain}
        aria-hidden={!isMain}
      >
        <main id="story-content">
          <Hero
            partnerName="You"
            birthdayDate={content.birthdayDate}
            photo={content.heroPhoto}
            mediaEnabled={isMain}
          />

          <LoveLetter
            recipient={content.loveLetterRecipient}
            signature={content.loveLetterSignature}
            paragraphs={content.loveLetterParagraphs}
          />

          <ReasonsWhy partnerName={content.partnerName} reasons={content.reasonsWhy} />

          <Gallery photos={content.galleryPhotos} pageActive={isMain} />

          <Timeline
            events={content.timeline}
            subtitle={content.timelineSubtitle}
            title={content.timelineTitle}
            weddingDateISO={content.weddingDateISO}
            countdownMessage={content.timelineCountdownMessage}
            nextChapter={content.timelineNextChapter}
          />

          <Distance paragraphs={content.distanceParagraphs} note={content.distanceNote} />

          <ReunionList items={content.reunionBucketList} intro={content.reunionIntro} />

          <Wishes subtitle={content.wishesSubtitle} intro={content.wishesIntro} wishes={content.wishes} />

          <Surprise
            intro={content.surpriseIntro}
            buttons={content.surpriseButtons}
            messages={content.surpriseMessages}
          />

          <Closing
            heading={content.closingHeading}
            thanks={content.closingThanks}
            credit={content.closingCredit}
            photo={content.closingPhoto}
            onReplay={handleReplay}
          />
        </main>

        <MusicPlayer
          songUrl={content.songUrl}
          songTitle={content.songTitle}
          hintId={musicHintId}
          active={isMain}
        />
      </div>

      <FloatingHearts trigger={celebrationTrigger} />
    </>
  );
}
