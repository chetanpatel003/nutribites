import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import { GiWheat } from "react-icons/gi";
import { MdScience, MdInventory } from "react-icons/md";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "From the fields of Neemuch to your kitchen. Learn about our commitment to purity, safety, and health.",
  openGraph: {
    title: "Our Story | Neemuch Nutribite",
    description:
      "From the fields of Neemuch to your kitchen. Learn about our commitment to purity, safety, and health.",
  },
};

const pillars = [
  {
    icon: GiWheat,
    title: "Clean Ingredients",
    desc: "Every product is made with 100% natural ingredients. No preservatives, no artificial flavours, no shortcuts.",
  },
  {
    icon: MdScience,
    title: "Local Sourcing",
    desc: "Directly from trusted farmers in Neemuch, MP — no middlemen, no adulteration. Farm to pack, always fresh.",
  },
  {
    icon: MdInventory,
    title: "Community First",
    desc: "We support local farming communities and create value that stays in Neemuch. When you buy from us, you support MP.",
  },
];

const timeline = [
  {
    year: "2022",
    title: "The Seed of an Idea",
    desc: "Growing up in Neemuch, surrounded by the finest seeds and spices, the idea was simple — why not share this purity with all of India?",
  },
  {
    year: "2023",
    title: "First Products Launch",
    desc: "Started with chia seeds, flaxseeds, and ashwagandha powder. Word spread through WhatsApp groups and local markets.",
  },
  {
    year: "2024",
    title: "Growing the Family",
    desc: "Expanded to 9 products, launched Instagram, and started shipping pan-India. Every order packed with care in Neemuch.",
  },
  {
    year: "2025",
    title: "Building the Brand",
    desc: "Neemuch Nutribite becomes a trusted name for natural superfoods. Thousands of happy customers and counting.",
  },
];

export default function AboutPage() {
  return (
    <section className="pt-28 pb-16 bg-parchment">
      <div className="mx-auto max-w-4xl px-6">
        {/* Hero */}
        <AnimatedSection className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
            Our Story
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-text-primary md:text-5xl">
            From the heart of MP
          </h1>
          <p className="mt-4 text-lg text-text-secondary">
            Pure nutrition, rooted in generations of farming wisdom
          </p>
        </AnimatedSection>

        {/* Founder Story */}
        <AnimatedSection className="mt-14">
          <div className="rounded-2xl bg-white p-8 shadow-sm border border-terracotta/10">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="shrink-0">
                <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-green-brand/20">
                  <Image
                    src="/logo.png"
                    alt="The Neemuch Nutribite Team"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-text-primary">
                  The Neemuch Nutribite Team
                </h2>
                <p className="mt-3 text-text-secondary leading-relaxed">
                  We are a small team of passionate individuals from Neemuch who
                  believe that the best nutrition comes from nature, not
                  factories. Growing up in India&apos;s seed capital, we saw
                  first-hand how the finest ingredients were being processed and
                  diluted before reaching consumers. We started Neemuch Nutribite
                  to change that — to bring farm-fresh, unadulterated superfoods
                  straight to your doorstep.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Brand Promise */}
        <AnimatedSection className="mt-14 text-center">
          <h2 className="font-display text-2xl font-bold text-text-primary">
            Our Promise
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-8">
            {[
              { hindi: "Shuddh", english: "Pure", color: "text-green-brand" },
              {
                hindi: "Surakshit",
                english: "Safe",
                color: "text-terracotta",
              },
              { hindi: "Swasth", english: "Healthy", color: "text-saffron" },
            ].map((item) => (
              <div key={item.hindi} className="text-center">
                <span
                  className={`font-display text-3xl font-bold ${item.color}`}
                >
                  {item.hindi}
                </span>
                <p className="mt-1 text-sm text-text-secondary">
                  {item.english}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div className="mt-16">
          <AnimatedSection className="text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-text-primary">
              Our Journey
            </h2>
          </AnimatedSection>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-green-brand/20 md:left-1/2 md:-translate-x-0.5" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <AnimatedSection key={item.year} delay={i * 0.1}>
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Dot */}
                    <div className="absolute left-6 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-green-brand ring-4 ring-parchment md:left-1/2" />

                    {/* Content */}
                    <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                      <div className="rounded-xl bg-white p-5 shadow-sm border border-terracotta/10">
                        <span className="text-sm font-bold text-saffron">
                          {item.year}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-semibold text-text-primary">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-text-secondary">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Three Pillars */}
        <div className="mt-16">
          <AnimatedSection className="text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-text-primary">
              What We Stand For
            </h2>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, i) => (
              <AnimatedSection key={pillar.title} delay={i * 0.1}>
                <div className="rounded-2xl bg-white p-6 text-center shadow-sm border border-terracotta/10 h-full">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-brand/10">
                    <pillar.icon className="h-7 w-7 text-green-brand" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-text-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">
                    {pillar.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Quote */}
        <AnimatedSection className="mt-16">
          <div className="grain-overlay rounded-2xl bg-green-brand p-10 text-center">
            <p className="font-display text-2xl italic text-parchment md:text-3xl">
              &ldquo;Jo zameen se aata hai, wahi sachcha poshan hai.&rdquo;
            </p>
            <p className="mt-4 text-sm text-parchment/60">
              What comes from the earth is true nourishment.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
