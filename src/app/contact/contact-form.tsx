"use client";

import { useState } from "react";
import { Check, Instagram, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ORDER_CTA, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Contact form.
 *
 * Backwoodeats takes orders through Instagram, so this form is wired to be
 * frictionless: on submit it composes the message and hands off to Instagram
 * (and shows a confirmation). To collect submissions to an inbox instead,
 * point `action` at a Formspree/your API endpoint and swap the handler.
 */
const inputClass =
  "w-full rounded-xl border border-input bg-white/[0.03] px-4 py-3 text-sm text-cream placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-ember/60 focus:ring-2 focus:ring-ember/20";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    // Hand off to the primary ordering channel.
    window.open(site.orderUrl, "_blank", "noopener,noreferrer");
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-ember/30 bg-ember/[0.06] p-10 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-ember-gradient text-charcoal-deep">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold">Thanks!</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          We just opened Instagram for you — send your message there and
          we&apos;ll get right back to you. You can also call us at{" "}
          <a href={site.phoneHref} className="font-semibold text-ember-soft">
            {site.phone}
          </a>
          .
        </p>
        <a
          href={site.orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-6")}
        >
          <Instagram className="h-5 w-5" />
          {ORDER_CTA}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            Phone <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(000) 000-0000"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          Email <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what you're craving or ask us anything…"
          className={cn(inputClass, "resize-y")}
        />
      </div>
      <button
        type="submit"
        className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
      >
        <Send className="h-5 w-5" />
        Send Message
      </button>
      <p className="text-center text-xs text-muted-foreground">
        Fastest response is always a direct message on Instagram.
      </p>
    </form>
  );
}
