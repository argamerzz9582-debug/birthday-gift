import type { Photo } from "@/data/content";

export function getPhotoLayoutId(photo: Photo, index: number) {
  return `memory-photo-${index}-${encodeURIComponent(photo.src || "empty")}`;
}
