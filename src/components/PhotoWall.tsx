import type { CSSProperties } from "react";
import Image from "next/image";
import { galleryPhotos } from "@/data/galleryImages";
import type { DrNjoGalleryImage } from "@/data/drNjoGallery";
import { cn } from "@/lib/utils";

interface PhotoSetProps {
  images: DrNjoGalleryImage[];
  className?: string;
}

/** Native width below which a photo is shown at its own size, not stretched. */
const SMALL_PHOTO_WIDTH = 400;

/** Caps historical thumbnails at their native width so they are not upscaled. */
export const nativeWidthStyle = (width: number): CSSProperties | undefined =>
  width < SMALL_PHOTO_WIDTH ? { maxWidth: width } : undefined;

const withDimensions = (images: DrNjoGalleryImage[]) =>
  images.flatMap(
    (image) => galleryPhotos.find((photo) => photo.id === image.id) ?? [],
  );

const tileClass =
  "overflow-hidden rounded-2xl border border-gray-200 bg-slate-50 shadow-sm";

/** Masonry columns of complete photos: no cropping and no holes in the grid. */
export function PhotoWall({ images, className }: PhotoSetProps) {
  return (
    <div className={cn("gap-4 sm:columns-2 lg:columns-3", className)}>
      {withDimensions(images).map((photo) => (
        <figure
          key={photo.id}
          className={cn("mb-4 flex break-inside-avoid justify-center", tileClass)}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            style={nativeWidthStyle(photo.width)}
            sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
            className="h-auto w-full object-contain"
          />
        </figure>
      ))}
    </div>
  );
}

/** One edge-to-edge row (wrapping on phones) of complete photos at one height. */
export function PhotoRow({ images, className }: PhotoSetProps) {
  return (
    <div className={cn("photo-row gap-4", className)}>
      {withDimensions(images).map((photo) => (
        <figure
          key={photo.id}
          className={tileClass}
          style={{ "--ratio": photo.width / photo.height } as CSSProperties}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 440px, 100vw"
            className="h-auto w-full object-contain"
          />
        </figure>
      ))}
    </div>
  );
}
