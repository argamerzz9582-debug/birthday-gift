"use client";

import { useEffect, useState } from "react";

type DaysTogetherCounterProps = {
  startDateISO: string;
};

type Elapsed = {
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
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

function getElapsed(startDateISO: string): Elapsed | null {
  const start = parseLocalDate(startDateISO);
  if (!start) return null;

  const diffMs = Date.now() - start.getTime();
  if (diffMs < 0) return null;

  const totalSeconds = Math.floor(diffMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export default function DaysTogetherCounter({ startDateISO }: DaysTogetherCounterProps) {
  const [elapsed, setElapsed] = useState<Elapsed | null>(null);

  useEffect(() => {
    if (!startDateISO) return;

    const update = () => setElapsed(getElapsed(startDateISO));
    const initialUpdate = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);

    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, [startDateISO]);

  if (!startDateISO) {
    return (
      <p className="days-counter days-counter--empty">
        Fill in <code>relationshipStartDateISO</code> in data/content.ts to show the days-together
        counter here.
      </p>
    );
  }

  if (!parseLocalDate(startDateISO)) {
    return <p className="days-counter days-counter--empty">Use a valid YYYY-MM-DD relationship date.</p>;
  }

  if (!elapsed) {
    return <p className="days-counter days-counter--empty" aria-live="off">Your days-together timer is starting…</p>;
  }

  return (
    <div className="days-counter" role="status" aria-live="off">
      <span className="days-counter__value">{elapsed.days.toLocaleString("en-US")}</span>
      <span className="days-counter__label">days together, and counting</span>
      <span className="days-counter__ticker">
        {String(elapsed.hours).padStart(2, "0")}:{String(elapsed.minutes).padStart(2, "0")}:
        {String(elapsed.seconds).padStart(2, "0")}
      </span>
    </div>
  );
}
