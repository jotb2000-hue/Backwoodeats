import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * Brand wordmark used in the navbar and footer.
 *
 * This is a typographic stand-in built from the brand palette. When the
 * official Backwoodeats logo is supplied, drop it into /public and replace
 * the markup below with a next/image — the rest of the site already pulls
 * its colors from the same tokens, so the identity will stay consistent.
 */
export function Logo({
  className,
  showFlame = true,
}: {
  className?: string;
  showFlame?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={site.name}
    >
      {showFlame && (
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-ember-gradient shadow-glow">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-charcoal-deep"
            fill="currentColor"
            aria-hidden
          >
            <path d="M13.5 0.7c.4 3.1-1.2 4.7-2.9 6.4C8.7 9 6.7 11 6.7 14.4a6.3 6.3 0 0 0 12.6.3c0-2.6-1.1-4.4-2-5.7-.3 1-1 1.8-2 2.1.8-2.4-.2-5.3-1.8-7-.5-.5-1.4-2-.99-3.4Z" />
          </svg>
        </span>
      )}
      <span className="font-display text-xl font-extrabold leading-none tracking-tight">
        Backwood<span className="text-gradient">eats</span>
      </span>
    </span>
  );
}
