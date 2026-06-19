"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { FoodImage } from "@/components/shared/food-image";
import { galleryItems, menu } from "@/lib/menu";
import { cn } from "@/lib/utils";

type GalleryItem = (typeof galleryItems)[number];

const FILTERS = [
  { label: "All", slug: "all" },
  ...menu.map((c) => ({ label: c.name, slug: c.slug })),
];

export function GalleryGrid({
  items = galleryItems,
  filterable = false,
}: {
  items?: GalleryItem[];
  filterable?: boolean;
}) {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      active === "all"
        ? items
        : items.filter((i) => i.categorySlug === active),
    [items, active],
  );

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () => setLightbox((p) => (p === null ? p : (p + 1) % visible.length)),
    [visible.length],
  );
  const prev = useCallback(
    () =>
      setLightbox((p) =>
        p === null ? p : (p - 1 + visible.length) % visible.length,
      ),
    [visible.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, next, prev]);

  return (
    <div>
      {filterable && (
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f.slug}
              onClick={() => setActive(f.slug)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                active === f.slug
                  ? "bg-ember-gradient text-charcoal-deep shadow-glow"
                  : "border border-white/15 bg-white/[0.03] text-muted-foreground hover:text-cream",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Masonry-style columns */}
      <div className="columns-2 gap-4 [column-fill:_balance] sm:columns-3 lg:columns-4">
        {visible.map((item, i) => (
          <motion.button
            layout
            key={`${item.name}-${i}`}
            onClick={() => setLightbox(i)}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
            className={cn(
              "group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              i % 5 === 0 ? "aspect-[3/4]" : "aspect-square",
            )}
          >
            <FoodImage
              alt={`${item.name} — ${item.category}`}
              tone={item.tone}
              rounded="rounded-none"
              label={item.name}
              className="h-full"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox !== null && visible[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-charcoal-deep/90 p-4 backdrop-blur-md"
            onClick={close}
          >
            <button
              aria-label="Close"
              onClick={close}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-cream hover:bg-white/[0.12]"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-cream hover:bg-white/[0.12] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-cream hover:bg-white/[0.12] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl"
            >
              <FoodImage
                alt={visible[lightbox].name}
                tone={visible[lightbox].tone}
                rounded="rounded-2xl"
                sizes="(max-width: 768px) 100vw, 768px"
              />
              <div className="mt-4 text-center">
                <p className="font-display text-xl font-bold">
                  {visible[lightbox].name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {visible[lightbox].category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
