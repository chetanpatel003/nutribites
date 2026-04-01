"use client";

import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppGeneralLink } from "@/lib/products";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppGeneralLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-110"
    >
      <FaWhatsapp className="h-7 w-7" />
    </a>
  );
}
