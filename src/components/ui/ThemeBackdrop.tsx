import Image from "next/image";
import { cn } from "@/lib/utils";

export type ThemeBackdropVariant =
  | "ironman-helmet"
  | "ironman-mark6"
  | "ironman-standing"
  | "spiderman-suit"
  | "spiderman-black";

interface ThemeBackdropProps {
  variant: ThemeBackdropVariant;
  position?: "right" | "left";
  className?: string;
}

const BACKDROP_ASSETS: Record<
  ThemeBackdropVariant,
  { src: string; dimensions: string; sizes: string }
> = {
  "ironman-helmet": {
    src: "/images/ironman-bg.png",
    dimensions: "h-[360px] w-[260px] sm:h-[460px] sm:w-[320px]",
    sizes: "(max-width: 640px) 260px, 320px",
  },
  "ironman-mark6": {
    src: "/images/ironman-mark6.png",
    dimensions: "h-[340px] w-[420px] sm:h-[430px] sm:w-[540px]",
    sizes: "(max-width: 640px) 420px, 540px",
  },
  "ironman-standing": {
    src: "/images/ironman-standing.png",
    dimensions: "h-[380px] w-[230px] sm:h-[480px] sm:w-[290px]",
    sizes: "(max-width: 640px) 230px, 290px",
  },
  "spiderman-suit": {
    src: "/images/spiderman-suit.png",
    dimensions: "h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]",
    sizes: "(max-width: 640px) 340px, 440px",
  },
  "spiderman-black": {
    src: "/images/spiderman-black.png",
    dimensions: "h-[240px] w-[420px] sm:h-[300px] sm:w-[560px]",
    sizes: "(max-width: 640px) 420px, 560px",
  },
};

/**
 * Renders a distinct, radial-masked transparent PNG render of Iron Man or
 * Spider-Man behind each section so frosted glass cards blur over it.
 */
export function ThemeBackdrop({
  variant,
  position = "right",
  className,
}: ThemeBackdropProps) {
  const asset = BACKDROP_ASSETS[variant];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-1/2 -translate-y-1/2 select-none",
        position === "right"
          ? "-right-10 sm:right-2 lg:right-8"
          : "-left-10 sm:left-2 lg:left-8",
        className
      )}
    >
      <div
        className={cn(
          "relative opacity-30 sm:opacity-35 [mask-image:radial-gradient(closest-side,black_50%,transparent_100%)]",
          asset.dimensions
        )}
      >
        <Image
          src={asset.src}
          alt=""
          fill
          sizes={asset.sizes}
          className="object-contain contrast-110 saturate-90"
        />
      </div>
    </div>
  );
}
