"use client";

import { useEffect, useState } from "react";

type WeddingCountdownProps = {
  targetDateISO: string;
  message: string;
};

type RemainingTime = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function parseLocalDate(dateISO: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateISO);
  if (!match) return null;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }

  return date;
}

function getRemainingTime(targetDateISO: string): RemainingTime | null {
  const target = parseLocalDate(targetDateISO);
  if (!target) return null;

  const totalSeconds = Math.max(0, Math.floor((target.getTime() - Date.now()) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad(value: number | undefined) {
  return String(value ?? "––").padStart(2, "0");
}

export default function WeddingCountdown({ targetDateISO, message }: WeddingCountdownProps) {
  const [remaining, setRemaining] = useState<RemainingTime | null>(null);

  useEffect(() => {
    const update = () => setRemaining(getRemainingTime(targetDateISO));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [targetDateISO]);

  if (!parseLocalDate(targetDateISO)) {
    return (
      <p className="wedding-countdown wedding-countdown--error">
        Set a valid wedding date in YYYY-MM-DD format to show the countdown.
      </p>
    );
  }

  return (
    <div
      className="wedding-countdown"
      role="timer"
      aria-live="off"
      aria-label={
        remaining
          ? `${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, and ${remaining.seconds} seconds until the wedding`
          : "Countdown to the wedding"
      }
    >
      <div className="wedding-countdown__days">
        <span className="wedding-countdown__number">
          {remaining ? remaining.days.toLocaleString("en-US") : "––"}
        </span>
        <span className="wedding-countdown__days-label">days left</span>
      </div>
      <p className="wedding-countdown__message">{message}</p>
      <div className="wedding-countdown__clock" aria-hidden="true">
        <span>{pad(remaining?.hours)}</span>
        <span className="wedding-countdown__separator">:</span>
        <span>{pad(remaining?.minutes)}</span>
        <span className="wedding-countdown__separator">:</span>
        <span>{pad(remaining?.seconds)}</span>
      </div>
      <span className="wedding-countdown__clock-label">HOURS&nbsp; : &nbsp;MINUTES&nbsp; : &nbsp;SECONDS</span>
    </div>
  );
}
