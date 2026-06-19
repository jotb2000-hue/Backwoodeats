"use client";

import { Instagram, Phone } from "lucide-react";
import { site } from "@/lib/site";

/**
 * Sticky bottom action bar — mobile only.
 * Keeps "Order on Instagram" and click-to-call one thumb-tap away on every
 * page, which is where the bulk of conversions happen on phones.
 */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
      <div className="border-t border-white/10 bg-charcoal-deep/90 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="grid h-12 w-14 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-cream"
          >
            <Phone className="h-5 w-5" />
          </a>
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ember-gradient text-sm font-bold text-primary-foreground shadow-glow"
          >
            <Instagram className="h-5 w-5" />
            Order on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
