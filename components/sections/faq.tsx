"use client";

import { useState, useRef } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is it free to join?",
    answer: "Yes, joining the early community is completely free. We're building our first community of businesses and creators before launch.",
  },
  {
    question: "When are you launching?",
    answer: "Coming soon. We'll notify you as soon as we're ready. By joining early, you'll be the first to know.",
  },
  {
    question: "Which cities are you launching in?",
    answer: "We're starting with select cities and expanding from there. Join to be part of our initial launch.",
  },
  {
    question: "Do I need a large following to join as a creator?",
    answer: "No. We're focused on content quality, skills, and reliability — not just follower count. If you can create great content, you belong here.",
  },
  {
    question: "What types of content will be available?",
    answer: "Reels, UGC, photography, videography, editing, events, property videos, and more. We're building for all types of content needs.",
  },
  {
    question: "What is WeColax and how does it work?",
    answer: "WeColax is a content marketplace built to make getting quality content simple. Businesses post what they need — from Instagram Reels to property videos — and connect with the right creative professionals. Creators can discover paid opportunities and manage bookings. We bring businesses and creators together.",
  },
  {
    question: "Where is WeColax available?",
    answer: "WeColax is currently focused on serving brands and creators across India, with plans to expand to other regions in the future.",
  },
  {
    question: "How is payment handled? Is it safe?",
    answer: "Absolutely. We use a secure escrow system. The brand deposits the budget upfront, which we hold safely. The creator gets paid only when they deliver the content and the brand approves it.",
  },
  {
    question: "Can I use WeColax for my restaurant, hotel, or real estate business?",
    answer: "Yes! Businesses from any industry — including restaurants, hotels, real estate, fashion, and retail — can use WeColax to find the perfect creative professional for their content needs.",
  },
];

export function FaqSection() {
  const [showAll, setShowAll] = useState(false);
  const faqTopRef = useRef<HTMLDivElement>(null);
  const visibleFaqs = showAll ? faqs : faqs.slice(0, 5); // Show first 5 by default, hide last 4

  const handleToggle = () => {
    if (showAll && faqTopRef.current) {
      // If we are currently showing all and about to collapse, scroll up first
      faqTopRef.current.scrollIntoView({ behavior: 'smooth' });
      // Small delay to allow scroll to start before snapping the layout
      setTimeout(() => setShowAll(false), 300);
    } else {
      setShowAll(true);
    }
  };

  return (
    <section id="faq" className="py-24 px-5 bg-muted/30" ref={faqTopRef}>
      <div className="max-w-2xl mx-auto flex flex-col">
        <ScrollReveal variant="up">
          <h2 className="font-heading font-700 text-3xl sm:text-4xl tracking-tight text-center mb-16">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <Accordion className="space-y-2 mb-6">
            {visibleFaqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-lg px-5 bg-background data-[state=open]:border-foreground/20 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold text-sm sm:text-base py-5 hover:no-underline cursor-pointer">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
          <div className="flex justify-center mt-2">
            <button 
              onClick={handleToggle}
              className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
            >
              {showAll ? "Show less" : "Show more"}
            </button>
          </div>
        </ScrollReveal>
      </div>

      {/* ============================================================ */}
      {/* SEO: FAQPage Schema — Tells Google to show these in search results */}
      {/* ============================================================ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />
    </section>
  );
}
