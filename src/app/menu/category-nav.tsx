"use client";

import { menu } from "@/lib/menu";

/**
 * Sticky in-page category navigation for the menu. Smooth-scrolls to each
 * category section (sections carry matching ids + scroll-mt).
 */
export function MenuCategoryNav() {
  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-16 z-30 border-y border-white/10 bg-charcoal-deep/80 backdrop-blur-xl lg:top-20"
    >
      <div className="container-wide">
        <ul className="no-scrollbar flex gap-2 overflow-x-auto py-3">
          {menu.map((c) => (
            <li key={c.slug}>
              <a
                href={`#${c.slug}`}
                className="inline-block whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-ember/50 hover:text-cream"
              >
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
