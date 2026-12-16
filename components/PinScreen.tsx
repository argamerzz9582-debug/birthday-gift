"use client";

import { useContext, useEffect, useRef, useState } from "react";
import FocusTrap from "focus-trap-react";
import confetti from "canvas-confetti";
import { motion, useReducedMotion } from "motion/react";
import { BackspaceIcon, LockIcon } from "./icons";
import { getLenis } from "./lenis-singleton";
import { StageActiveContext } from "./StageTransition";
import { playKeyTap, playPinSuccess, playPinWrong } from "./sound-effects";

type PinScreenProps = {
  pin: string;
  partnerName: string;
  hint?: string;
  onUnlock: () => void;
};

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "back"];

export default function PinScreen({ pin, partnerName, hint, onUnlock }: PinScreenProps) {
  const [digits, setDigits] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const firstKeyRef = useRef<HTMLButtonElement>(null);
  const busyRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);
  const isStageActive = useContext(StageActiveContext);
  const prefersReducedMotion = useReducedMotion();
  const length = pin.length;
  const showHint = Boolean(hint) && wrongAttempts >= 2;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, []);

  const checkCode = (candidate: string) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setIsChecking(true);

    if (candidate === pin) {
      playPinSuccess();
      setSuccess(true);
      setError(false);
      if (!prefersReducedMotion) {
        confetti({
          particleCount: 42,
          spread: 52,
          startVelocity: 22,
          ticks: 90,
          scalar: 0.82,
          origin: { x: 0.5, y: 0.62 },
          colors: ["#3B82F6", "#F59E0B", "#10B981", "#F4F7FB"],
          zIndex: 260,
          disableForReducedMotion: true,
        });
      }
      timeoutRef.current = window.setTimeout(onUnlock, 880);
      return;
    }

    playPinWrong();
    setError(true);
    setWrongAttempts((count) => count + 1);
    timeoutRef.current = window.setTimeout(() => {
      setDigits("");
      setError(false);
      setIsChecking(false);
      busyRef.current = false;
      timeoutRef.current = null;
    }, 650);
  };

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    []
  );

  const pressKey = (key: string) => {
    if (busyRef.current || success) return;
    playKeyTap();
    setError(false);

    if (key === "back") {
      setDigits((current) => current.slice(0, -1));
      return;
    }
    if (!/^\d$/.test(key) || digits.length >= length) return;
    const nextDigits = digits + key;
    setDigits(nextDigits);
    if (nextDigits.length === length) checkCode(nextDigits);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      pressKey(event.key);
    } else if (event.key === "Backspace") {
      event.preventDefault();
      pressKey("back");
    }
  };

  return (
    <FocusTrap
      active={isStageActive}
      focusTrapOptions={{
        initialFocus: () => firstKeyRef.current ?? undefined,
        fallbackFocus: () => rootRef.current ?? undefined,
        escapeDeactivates: false,
        returnFocusOnDeactivate: false,
      }}
    >
      <div
        ref={rootRef}
        className="pin-screen"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pin-screen-title"
        aria-describedby="pin-screen-subtitle pin-screen-progress pin-screen-error"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
      >
        <div className="pin-screen__card">
          <div className="pin-screen__lock" aria-hidden="true">
            <LockIcon size={25} />
          </div>
          <p className="pin-screen__eyebrow">A private moment</p>
          <h1 className="pin-screen__title" id="pin-screen-title">
            A little something for {partnerName}
          </h1>
          <p className="pin-screen__subtitle" id="pin-screen-subtitle">
            Enter the code to unlock it.
          </p>
          {showHint ? <p className="pin-screen__hint">{hint}</p> : null}

          <div
            className={`pin-screen__dots ${error ? "pin-screen__dots--error" : ""} ${
              success ? "pin-screen__dots--success" : ""
            }`}
            aria-hidden="true"
          >
            {Array.from({ length }).map((_, index) => (
              <span key={index} className={index < digits.length ? "is-filled" : ""} />
            ))}
          </div>

          <p className="pin-screen__progress-note" id="pin-screen-progress" aria-live="polite" aria-atomic="true">
            {success ? "Code accepted" : `${digits.length} of ${length} digits entered`}
          </p>
          <p className="pin-screen__error" id="pin-screen-error" role="status" aria-live="polite" aria-atomic="true">
            {error ? "That code did not match. Try again." : success ? "Unlocked." : " "}
          </p>

          <div className="pin-screen__keypad" role="group" aria-label={`${length}-digit passcode keypad`}>
            {KEYS.map((key, index) =>
              key === "" ? (
                <span key={index} aria-hidden="true" />
              ) : (
                <motion.button
                  key={index}
                  ref={key === "1" ? firstKeyRef : undefined}
                  type="button"
                  className={`pin-screen__key${key === "back" ? " pin-screen__key--backspace" : ""}`}
                  onClick={() => pressKey(key)}
                  aria-label={key === "back" ? "Delete last digit" : `Digit ${key}`}
                  disabled={isChecking || success}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 430, damping: 25, mass: 0.55 }}
                >
                  {key === "back" ? <BackspaceIcon /> : key}
                </motion.button>
              )
            )}
          </div>
          <p className="pin-screen__footnote">A small code, for a big surprise.</p>
        </div>
      </div>
    </FocusTrap>
  );
}
