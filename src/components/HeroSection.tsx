"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";

const words = ["Pure", "nutrition.", "Born", "in", "Neemuch."];

export default function HeroSection() {
  return (
    <section className="grain-overlay relative min-h-screen flex items-center bg-parchment overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-32 md:grid-cols-2 md:items-center">
        {/* Left */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-4 text-sm font-semibold uppercase tracking-widest text-terracotta"
          >
            From the heart of Madhya Pradesh
          </motion.p>

          <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.12 }}
                className={
                  word === "Neemuch."
                    ? "text-green-brand"
                    : "text-text-primary"
                }
              >
                {word}{" "}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mt-6 max-w-lg text-lg text-text-secondary"
          >
            Clean ingredients, honest nutrition. Premium seeds, superfoods &
            herbal powders sourced directly from Neemuch&apos;s fertile
            heartland.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              href="/products"
              className="rounded-lg bg-green-brand px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-green-brand/90 hover:shadow-lg"
            >
              Shop Now
            </Link>
            <Link
              href="/about"
              className="rounded-lg border-2 border-green-brand px-6 py-3.5 text-sm font-semibold text-green-brand transition-all hover:bg-green-brand hover:text-white"
            >
              Our Story
            </Link>
          </motion.div>
        </div>

        {/* Right - Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/images/products/dry-fruits-mix.jpg"
              alt="Neemuch Nutribite premium products"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Decorative badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.3, type: "spring" }}
            className="absolute -bottom-4 -left-4 rounded-2xl bg-saffron px-4 py-3 shadow-lg"
          >
            <p className="text-sm font-bold text-text-primary">100% Natural</p>
            <p className="text-xs text-text-primary/70">No preservatives</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiChevronDown className="h-8 w-8 text-text-secondary/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
