"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Instagram, MapPin, Star, UtensilsCrossed } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ORDER_CTA, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-16 lg:pt-20">
      {/* Cinematic background — swap the gradient block for a hero photo/video
          by dropping it behind this layer. */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep via-charcoal to-charcoal-deep" />
        <div className="absolute inset-0 bg-char-grain" />
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-ember/25 blur-[120px]"
        />
        <motion.div
          aria-hidden
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-24 bottom-1/4 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[130px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--charcoal-deep))_95%)]" />
      </div>

      <div className="container-wide w-full py-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={item} className="mb-6 flex justify-center">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-cream">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-ember/70" />
                <span className="h-2 w-2 rounded-full bg-ember" />
              </span>
              Open late • {site.hours.days}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            {site.city}&apos;s Favorite{" "}
            <span className="text-gradient">Late-Night</span> Food Spot
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg lg:text-xl"
          >
            {site.shortDescription}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href={site.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "primary", size: "xl" }), "w-full sm:w-auto")}
            >
              <Instagram className="h-5 w-5" />
              {ORDER_CTA}
            </a>
            <Link
              href="/menu"
              className={cn(buttonVariants({ variant: "outline", size: "xl" }), "w-full sm:w-auto")}
            >
              <UtensilsCrossed className="h-5 w-5" />
              View Menu
            </Link>
          </motion.div>

          {/* Trust / info strip */}
          <motion.div
            variants={item}
            className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            <InfoStat
              icon={<Clock className="h-5 w-5" />}
              label="Hours"
              value="8PM – 2AM"
            />
            <InfoStat
              icon={<MapPin className="h-5 w-5" />}
              label="Location"
              value={`${site.city}, ${site.stateAbbr}`}
            />
            <InfoStat
              icon={<Star className="h-5 w-5" />}
              label="Loved Locally"
              value="Fan Favorite"
            />
            <InfoStat
              icon={<UtensilsCrossed className="h-5 w-5" />}
              label="Serving Since"
              value={`${site.yearsInBusiness} Years`}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        aria-hidden
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <span className="h-2 w-1 rounded-full bg-cream/60" />
        </div>
      </motion.div>
    </section>
  );
}

function InfoStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="glass rounded-2xl px-4 py-4 text-center">
      <div className="mx-auto mb-2 grid h-9 w-9 place-items-center rounded-full bg-ember/15 text-ember-soft">
        {icon}
      </div>
      <p className="text-[0.68rem] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 font-display text-sm font-bold text-cream">{value}</p>
    </div>
  );
}
