import type { TheoryImage } from "@/content/taxi/types";
import { cn } from "@/lib/utils";

type TheoryFigureProps = {
  image: TheoryImage;
  className?: string;
};

export function TheoryFigure({ image, className }: TheoryFigureProps) {
  return (
    <figure className={cn("mt-5", className)}>
      <div className="overflow-hidden rounded-xl border border-amber-200/90 bg-gradient-to-b from-slate-50 to-amber-50/30 p-4 shadow-sm">
        <div className="flex min-h-[140px] items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            className="mx-auto max-h-52 w-full max-w-md object-contain"
          />
        </div>
      </div>
      {image.caption && (
        <figcaption className="mt-2 text-center text-xs leading-relaxed text-amber-900/75 sm:text-sm">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

type TheoryFigureGridProps = {
  images: TheoryImage[];
};

export function TheoryFigureGrid({ images }: TheoryFigureGridProps) {
  return (
    <div
      className={cn(
        "mt-5 grid gap-4",
        images.length === 2 && "sm:grid-cols-2",
        images.length >= 3 && "sm:grid-cols-3"
      )}
    >
      {images.map((image) => (
        <TheoryFigure key={image.src + image.alt} image={image} />
      ))}
    </div>
  );
}
