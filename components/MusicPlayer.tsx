"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { MusicIcon, MuteIcon, PauseIcon, PlayIcon, VolumeIcon } from "./icons";

type MusicPlayerProps = {
  songUrl: string;
  songTitle: string;
  /** Incremented when the gift opens to show a fresh, dismissible play hint. */
  hintId?: number;
  /** Keep the audio source detached until the main story is open. */
  active?: boolean;
};

type TrackState = {
  source: string;
  currentTime: number;
  duration: number;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export default function MusicPlayer({ songUrl, songTitle, hintId = 0, active = true }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const seekToggleRef = useRef<HTMLButtonElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [errorSource, setErrorSource] = useState<string | null>(null);
  const [dismissedHintId, setDismissedHintId] = useState(0);
  const [expiredHintId, setExpiredHintId] = useState(0);
  const [seekOpen, setSeekOpen] = useState(false);
  const [track, setTrack] = useState<TrackState>({ source: "", currentTime: 0, duration: 0 });
  const [seekingSource, setSeekingSource] = useState<string | null>(null);
  const hasSong = Boolean(songUrl);
  const canPlay = active && hasSong;
  const loadError = errorSource === songUrl;
  const currentTime = track.source === songUrl ? track.currentTime : 0;
  const duration = track.source === songUrl ? track.duration : 0;
  const isSeeking = seekingSource === songUrl;
  const progress = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const hintVisible = Boolean(hintId) && canPlay && dismissedHintId !== hintId && expiredHintId !== hintId;

  useEffect(() => {
    if (!active) audioRef.current?.pause();
  }, [active]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (!hintVisible) return;
    const timer = window.setTimeout(() => setExpiredHintId(hintId), 6000);
    return () => window.clearTimeout(timer);
  }, [hintId, hintVisible]);

  useEffect(() => {
    if (!hintVisible || !hintRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const entrance = gsap.fromTo(
      hintRef.current,
      { opacity: 0, y: 10, scale: 0.85 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(2)" }
    );
    return () => {
      entrance.kill();
    };
  }, [hintVisible]);

  const dismissHint = () => setDismissedHintId(hintId);

  const syncMetadata = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setTrack({
      source: songUrl,
      currentTime: Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
      duration: Number.isFinite(audio.duration) ? audio.duration : 0,
    });
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || isSeeking) return;
    setTrack({
      source: songUrl,
      currentTime: audio.currentTime || 0,
      duration: Number.isFinite(audio.duration) ? audio.duration : 0,
    });
  };

  const handleSeek = (value: number) => {
    const audio = audioRef.current;
    const nextDuration = audio && Number.isFinite(audio.duration) ? audio.duration : duration;
    setTrack({ source: songUrl, currentTime: value, duration: nextDuration });
    if (audio && Number.isFinite(value)) audio.currentTime = value;
  };

  const togglePlayback = () => {
    dismissHint();
    const audio = audioRef.current;
    if (!audio || !canPlay) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    void audio.play().catch(() => {
      setIsPlaying(false);
      setErrorSource(songUrl);
    });
  };

  if (!hasSong) {
    return (
      <div className="music-player" role="group" aria-label="Music player">
        <span className="music-player__btn btn btn--icon" aria-hidden="true">
          <MusicIcon size={16} />
        </span>
        <span className="music-player__label">No song added yet</span>
      </div>
    );
  }

  return (
    <div className="music-player" role="group" aria-label="Background music player">
      {hintVisible ? (
        <div className="music-player__hint" ref={hintRef} role="status">
          <span className="music-player__hint-text">🎵 There&apos;s a song for this, tap play!</span>
        </div>
      ) : null}

      <audio
        ref={audioRef}
        src={canPlay ? songUrl : undefined}
        loop
        preload="none"
        muted={isMuted}
        onLoadedMetadata={syncMetadata}
        onDurationChange={syncMetadata}
        onTimeUpdate={handleTimeUpdate}
        onSeeked={syncMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setErrorSource(songUrl);
        }}
      />

      <button
        type="button"
        className="btn btn--icon music-player__btn"
        onClick={togglePlayback}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        data-tooltip={isPlaying ? "Pause" : "Play"}
        disabled={!canPlay}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <button
        type="button"
        className="btn btn--icon music-player__btn"
        onClick={() => {
          setIsMuted((value) => !value);
          dismissHint();
        }}
        aria-pressed={isMuted}
        aria-label={isMuted ? "Unmute sound" : "Mute sound"}
        data-tooltip={isMuted ? "Unmute" : "Mute"}
        disabled={!canPlay}
      >
        {isMuted ? <MuteIcon /> : <VolumeIcon />}
      </button>

      {loadError ? (
        <span className="music-player__label music-player__label--error">
          Can&apos;t play this link. It needs to be a direct audio file, like an MP3.
        </span>
      ) : (
        <button
          ref={seekToggleRef}
          type="button"
          className="music-player__label music-player__label-button"
          onClick={() => {
            setSeekOpen((open) => !open);
            dismissHint();
          }}
          aria-label={`Track controls for ${songTitle}`}
          aria-expanded={seekOpen}
          aria-controls="music-seek-panel"
          data-tooltip="Adjust track position"
          disabled={!canPlay}
        >
          {songTitle}
        </button>
      )}

      <div
        id="music-seek-panel"
        className="music-player__seek-panel"
        hidden={!seekOpen || !canPlay || loadError}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setSeekOpen(false);
            seekToggleRef.current?.focus();
          }
        }}
      >
        <label className="visually-hidden" htmlFor="music-seek">
          Seek through track
        </label>
        <input
          id="music-seek"
          className="music-player__range"
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={duration ? Math.min(currentTime, duration) : 0}
          disabled={!canPlay || duration <= 0}
          aria-label={`Track position for ${songTitle}`}
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
          style={{ "--range-progress": `${progress}%` } as React.CSSProperties}
          onChange={(event) => handleSeek(Number(event.currentTarget.value))}
          onPointerDown={() => setSeekingSource(songUrl)}
          onPointerUp={() => setSeekingSource(null)}
          onBlur={() => setSeekingSource(null)}
          onKeyDown={() => setSeekingSource(songUrl)}
          onKeyUp={() => setSeekingSource(null)}
        />
        <span className="music-player__times" aria-live="off">
          <span>{formatTime(currentTime)}</span> / <span>{formatTime(duration)}</span>
        </span>
      </div>
    </div>
  );
}
