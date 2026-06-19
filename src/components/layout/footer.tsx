import Link from "next/link";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { NAV_LINKS, ORDER_CTA, site } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10 bg-charcoal-deep/60">
      <div className="container-wide grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {site.tagline}. Fresh, made-to-order food and real potato fries,
            served hot in {site.city}, {site.stateAbbr} when most places have
            already closed.
          </p>
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            <Instagram className="h-4 w-4" />
            {ORDER_CTA}
          </a>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
            Explore
          </h3>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
            Hours
          </h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ember-soft" />
              <span>
                {site.hours.days}
                <br />
                {site.hours.time}
              </span>
            </li>
            <li className="text-xs text-muted-foreground/70">
              Closed Sunday – Wednesday
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
            Find &amp; Order
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-cream"
              >
                <Phone className="h-4 w-4 shrink-0 text-ember-soft" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-cream"
              >
                <Instagram className="h-4 w-4 shrink-0 text-ember-soft" />
                @{site.instagramHandle}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-soft" />
              {site.city}, {site.state}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pb-24 lg:pb-0">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            Proudly serving {site.city}, {site.state} for {site.yearsInBusiness}{" "}
            years.
          </p>
        </div>
      </div>
    </footer>
  );
}
