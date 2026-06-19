import Image from "next/image";
import { UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FoodTone } from "@/lib/menu";

/**
 * Premium image slot for food photography.
 *
 * If `src` is provided it renders an optimized next/image. Otherwise it
 * renders a warm, on-brand gradient placeholder so the layout looks
 * intentional and "delicious" until real photography is dropped in.
 *
 * To use real photos: place files in /public/images and pass the path,
 * e.g. <FoodImage src="/images/burgers.jpg" alt="The Backwood Classic" />
 */

const TONE_GRADIENTS: Record<FoodTone, string> = {
  ember: "from-[#c63a12] via-[#e8662a] to-[#7a230a]",
  gold: "from-[#b9791a] via-[#e0a233] to-[#5e3a08]",
  smoke: "from-[#3a2b22] via-[#6b4f3d] to-[#1c130d]",
  char: "from-[#2a1c14] via-[#4a3326] to-[#120b07]",
  cream: "from-[#caa46a] via-[#e8cfa0] to-[#6e4f2c]",
  rust: "from-[#8a2f12] via-[#b9531f] to-[#3d150a]",
};

export function FoodImage({
  src,
  alt,
  tone = "ember",
  label,
  className,
  priority,
  rounded = "rounded-2xl",
  sizes = "(max-width: 768px) 100vw, 33vw",
}: {
  src?: string;
  alt: string;
  tone?: FoodTone;
  label?: string;
  className?: string;
  priority?: boolean;
  rounded?: string;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "group relative isolate aspect-[4/3] w-full overflow-hidden",
        rounded,
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 bg-gradient-to-br transition-transform duration-700 ease-out group-hover:scale-105",
            TONE_GRADIENTS[tone],
          )}
        >
          {/* dramatic lighting + texture */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(0,0,0,0.45),transparent_50%)]" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:repeating-linear-gradient(45deg,#000_0,#000_1px,transparent_1px,transparent_6px)]" />
          <div className="absolute inset-0 grid place-items-center">
            <UtensilsCrossed
              className="h-12 w-12 text-white/40"
              strokeWidth={1.25}
            />
          </div>
        </div>
      )}

      {/* gradient floor for legibility of overlaid labels */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />

      {label && (
        <span className="absolute bottom-3 left-3 z-10 font-display text-sm font-semibold text-white/90 drop-shadow">
          {label}
        </span>
      )}
    </div>
  );
}
