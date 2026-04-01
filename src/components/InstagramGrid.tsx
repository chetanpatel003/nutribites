"use client";

import Image from "next/image";
import { FaInstagram } from "react-icons/fa";
import AnimatedSection from "./AnimatedSection";

const photos = [
  "chia-seeds.jpg",
  "khas-khas.jpg",
  "ashwagandha-powder.jpg",
  "dry-fruits-mix.jpg",
  "tulsi-beej.jpg",
  "quinoa.jpg",
];

export default function InstagramGrid() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold text-text-primary">
            Follow Us on Instagram
          </h2>
          <a
            href="https://www.instagram.com/neemuchnutribites/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-terracotta hover:text-terracotta/80 transition-colors"
          >
            <FaInstagram className="h-4 w-4" />
            @neemuchnutribite
          </a>
        </AnimatedSection>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {photos.map((photo, i) => (
            <AnimatedSection key={photo} delay={i * 0.05}>
              <a
                href="https://www.instagram.com/neemuchnutribites/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl"
              >
                <Image
                  src={`/images/products/${photo}`}
                  alt="Neemuch Nutribite on Instagram"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-green-brand/0 transition-colors group-hover:bg-green-brand/30">
                  <FaInstagram className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
