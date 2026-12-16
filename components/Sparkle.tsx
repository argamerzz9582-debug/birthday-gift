"use client";

import { useSyncExternalStore } from "react";
import Lottie from "lottie-react";
import sparkleAnimation from "@/public/lottie/sparkle.json";

type SparkleProps = {
  className?: string;
};

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return !window.matchMedia(MOTION_QUERY).matches;
}

function getServerMotionPreference() {
  return false;
}

export default function Sparkle({ className = "" }: SparkleProps) {
  const enabled = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference
  );

  if (!enabled) return null;

  return (
    <div className={`sparkle ${className}`} aria-hidden="true">
      <Lottie animationData={sparkleAnimation} loop autoplay />
    </div>
  );
}
