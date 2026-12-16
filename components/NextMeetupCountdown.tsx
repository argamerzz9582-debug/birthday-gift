"use client";

import { useEffect, useState } from "react";

type NextMeetupCountdownProps = {
  targetDateISO: string;
  location: string;
  whenLabel: string;
};

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  past: boolean;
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

function getCountdown(targetDateISO: string): Countdown | null {
  const target = parseLocalDate(targetDateISO);
  if (!target) return null;

  const differenceMs = target.getTime() - Date.now();
  if (differenceMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true };
  }

  const totalSeconds = Math.floor(differenceMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    past: false,
  };
}

function getRecapDate(dateISO: string) {
  const target = parseLocalDate(dateISO);
  if (!target) return "that meetup";
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(target);
}

export default function NextMeetupCountdown({
  targetDateISO,
  location,
  whenLabel,
}: NextMeetupCountdownProps) {
  const [countdown, setCountdown] = useState<Countdown | null>(null);

  useEffect(() => {
    if (!targetDateISO) return;

    const update = () => setCountdown(getCountdown(targetDateISO));
    const initialUpdate = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, [targetDateISO]);

  if (!targetDateISO) {
    return <p className="days-counter days-counter--empty">Add a meetup date in data/content.ts to show a countdown.</p>;
  }

  if (!parseLocalDate(targetDateISO)) {
    return <p className="days-counter days-counter--empty">Use a valid YYYY-MM-DD date for nextMeetupDateISO in data/content.ts.</p>;
  }

  if (!countdown) {
    return <p className="days-counter days-counter--empty" aria-live="off">Preparing the meetup timer…</p>;
  }

  if (countdown.past) {
    return (
      <div className="days-counter days-counter--meetup days-counter--recap" role="status" aria-live="off">
        <span className="days-counter__recap-label">Memory Unlocked / Recap</span>
        <span className="days-counter__value">✦</span>
        <div>
          <span className="days-counter__label">{getRecapDate(targetDateISO)} in {location} is part of your story now.</span>
          <p className="days-counter__recap-copy">The countdown has become a memory to keep.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="days-counter days-counter--meetup" role="status" aria-live="off">
      <span className="days-counter__value">{countdown.days.toLocaleString("en-US")}</span>
      <span className="days-counter__label">days until {whenLabel.toLowerCase()}</span>
      <span className="days-counter__ticker">
        {String(countdown.hours).padStart(2, "0")}:{String(countdown.minutes).padStart(2, "0")}:
        {String(countdown.seconds).padStart(2, "0")}
      </span>
      <span className="days-counter__note">Seeing you in {location}</span>
    </div>
  );
}
