"use client";

import AnimatedSection from "./AnimatedSection";

export default function NewsletterSection() {
  return (
    <section className="bg-parchment py-12 border-t border-terracotta/10">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <AnimatedSection>
          <h2 className="font-display text-2xl font-bold text-text-primary">
            Get health tips &amp; new arrivals in your inbox
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Join the Nutribite family for exclusive offers and wellness tips.
          </p>
          <form
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-lg border border-terracotta/20 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-green-brand focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-green-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-brand/90"
            >
              Subscribe
            </button>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
