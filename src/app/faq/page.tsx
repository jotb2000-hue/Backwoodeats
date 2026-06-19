import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Accordion, type AccordionItemData } from "@/components/ui/accordion";
import { Reveal } from "@/components/shared/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ — Hours, Ordering & Pickup",
  description: `Frequently asked questions about Backwoodeats in ${site.city}, ${site.stateAbbr}: hours, how to order on Instagram, pickup, location, and our most popular items.`,
  alternates: { canonical: "/faq" },
};

// Plain-text answers power both the UI and the FAQ structured data.
const faqs: { question: string; answer: string }[] = [
  {
    question: "What time are you open?",
    answer: `We're open ${site.hours.days}, from ${site.hours.time}. We're closed Sunday through Wednesday.`,
  },
  {
    question: "How do I place an order?",
    answer:
      "Send us a direct message on Instagram with what you'd like. It's the fastest way to order — we'll confirm your order and let you know when it's ready. You can also call us.",
  },
  {
    question: "Do you offer pickup?",
    answer:
      "Yes — Backwoodeats is pickup and to-go. Once you message us your order on Instagram, we'll confirm a pickup time and share the details.",
  },
  {
    question: "Where are you located?",
    answer: `We're based in ${site.city}, ${site.state}. Exact pickup details are shared when you place your order so everything goes smoothly.`,
  },
  {
    question: "What are your most popular items?",
    answer:
      "Our signature loaded fries, classic burgers, and crispy wings are fan favorites — and people love that our fresh-cut fries are made from real potatoes. The fresh chicken alfredo and loaded quesadillas are also big hits.",
  },
  {
    question: "Are your fries really made from fresh potatoes?",
    answer:
      "Absolutely. We hand-cut real potatoes and fry them fresh — never frozen, never from a bag. It's one of the things that sets us apart.",
  },
  {
    question: "How do I see current prices?",
    answer:
      "Just message us on Instagram and we'll share current pricing right away. Pricing can vary, so we confirm it when you order to keep everything accurate.",
  },
  {
    question: "Do you take orders ahead of time?",
    answer:
      "During our open nights, DM us as early as you like and we'll get your order in the queue. Reaching out early on a busy weekend is a great way to skip the wait.",
  },
];

const items: AccordionItemData[] = faqs.map((f) => ({
  question: f.question,
  answer: f.answer,
}));

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions? <span className="text-gradient">We&apos;ve got answers</span>
          </>
        }
        description="Everything you need to know about ordering, hours, and pickup at Backwoodeats."
      />

      <section className="section-pad pt-4">
        <div className="container-wide max-w-3xl">
          <Reveal className="rounded-2xl border border-white/10 bg-card px-6 sm:px-9">
            <Accordion items={items} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        headline="Still hungry for answers?"
        sub="Message us on Instagram — we're happy to help and even happier to feed you."
      />
    </>
  );
}
