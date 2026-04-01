"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { Product, getWhatsAppLink } from "@/lib/products";

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group overflow-hidden rounded-2xl border border-terracotta/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-parchment">
          <Image
            src={product.imageSrc}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <span className="absolute top-3 left-3 rounded-full bg-green-brand px-3 py-1 text-xs font-medium text-white">
            {product.category}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-display text-lg font-semibold text-text-primary hover:text-green-brand transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-text-secondary line-clamp-1">
          {product.tagline}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-text-secondary">{product.weight}</span>
          <span className="text-lg font-bold text-green-brand">
            &#8377;{product.price}
          </span>
        </div>
        <a
          href={getWhatsAppLink(product.name, product.weight)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-whatsapp/90"
        >
          <FaWhatsapp className="h-4 w-4" />
          Order on WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
