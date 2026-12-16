"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CameraIcon } from "./icons";
import type { Photo } from "@/data/content";

type PhotoFrameProps = {
  photo: Photo;
  className?: string;
  priority?: boolean;
  showCaption?: boolean;
  sizes?: string;
  /** Delay video source mounting/playback until the containing story is open. */
  mediaEnabled?: boolean;
};

const VIDEO_EXTENSIONS = [".mp4", ".webm", ".ogg", ".mov", ".m4v"];

function isVideoSrc(src: string) {
  const clean = src.split(/[?#]/, 1)[0].toLowerCase();
  return VIDEO_EXTENSIONS.some((extension) => clean.endsWith(extension));
}

export default function PhotoFrame({
  photo,
  className = "",
  priority = false,
  showCaption = true,
  sizes = "(min-width: 640px) 33vw, 45vw",
  mediaEnabled = true,
}: PhotoFrameProps) {
  const [errored, setErrored] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasPhoto = Boolean(photo.src) && !errored;
  const isVideo = hasPhoto && isVideoSrc(photo.src);
  const shouldRenderVideo = isVideo && mediaEnabled;


  useEffect(() => {
    const video = videoRef.current;
    if (!shouldRenderVideo || !video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        // A muted living photo is optional; leave its poster visible if autoplay is denied.
      });
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => {
      motionPreference.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [shouldRenderVideo, photo.src]);

  const onMediaError = () => setErrored(true);

  return (
    <div className={`frame ${hasPhoto ? "" : "frame--empty"} ${className}`}>
      <span className="frame__tape" aria-hidden="true" />
      <div className="frame__window">
        {hasPhoto ? (
          isVideo ? (
            shouldRenderVideo ? (
              <video
                ref={videoRef}
                className="frame__video"
                src={photo.src}
                poster={photo.posterSrc}
                aria-label={photo.alt}
                role="img"
                preload="none"
                loop
                muted
                playsInline
                onError={onMediaError}
              />
            ) : photo.posterSrc ? (
              <Image
                src={photo.posterSrc}
                alt={photo.alt}
                fill
                sizes={sizes}
                loading="lazy"
                className="frame__img"
                onError={onMediaError}
              />
            ) : (
              <div className="frame__video-placeholder" role="img" aria-label={photo.alt} />
            )
          ) : (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={sizes}
              priority={priority}
              loading={priority ? undefined : "lazy"}
              className="frame__img"
              onError={onMediaError}
            />
          )
        ) : (
          <>
            <CameraIcon className="frame__empty-icon" />
            <p>No photo yet, add one to public/photos</p>
          </>
        )}
      </div>
      {showCaption && photo.caption ? <p className="frame__caption">{photo.caption}</p> : null}
    </div>
  );
}
