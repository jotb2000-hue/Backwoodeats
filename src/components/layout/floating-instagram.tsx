"use client";

import { Instagram } from "lucide-react";
import { site } from "@/lib/site";

/**
 * Floating Instagram button — desktop/tablet only (mobile uses the action
 * bar). Always-visible nudge toward the primary ordering channel.
 */
export function FloatingInstagram() {
  return (
    <a
      href={site.orderUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on Instagram"
      className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-ember-gradient px-5 py-4 font-semibold text-primary-foreground shadow-glow animate-pulse-ring lg:flex"
    >
      <Instagram className="h-5 w-5" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-300 group-hover:max-w-[10rem] group-hover:opacity-100">
        Order on Instagram
      </span>
    </a>
  );
}
