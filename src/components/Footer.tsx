import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import FooterNewsletter from "./FooterNewsletter";

export default function Footer() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "919XXXXXXXXX";

  return (
    <footer className="bg-green-brand text-parchment">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <Image
                src="/logo.png"
                alt="Neemuch Nutribite"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="font-display text-lg font-bold text-parchment">
                Neemuch Nutribite
              </span>
            </div>
            <p className="text-sm text-parchment/70">
              Pure Nutrition. Born in Neemuch.
            </p>
            <p className="mt-2 max-w-sm text-sm text-parchment/60">
              Premium natural seeds, superfoods & herbal powders sourced
              directly from the heart of Madhya Pradesh. No additives, no
              preservatives.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-parchment/70">
              <li>
                <Link
                  href="/products"
                  className="hover:text-parchment transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-parchment transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-parchment transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-parchment transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-4 font-display text-base font-semibold">
              Connect
            </h3>
            <div className="flex gap-3">
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-parchment/10 transition-colors hover:bg-parchment/20"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/neemuchnutribites/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-parchment/10 transition-colors hover:bg-parchment/20"
                aria-label="Instagram"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-xs text-parchment/50">
              Neemuch, Madhya Pradesh, India
            </p>
          </div>
        </div>

        {/* Newsletter in footer */}
        <div className="mt-10 border-t border-parchment/10 pt-8">
          <div className="mx-auto max-w-md text-center">
            <p className="text-sm font-medium text-parchment/80">
              Get health tips & new arrivals in your inbox
            </p>
            <FooterNewsletter />
          </div>
        </div>

        <div className="mt-8 border-t border-parchment/10 pt-6 text-center text-xs text-parchment/40">
          &copy; {new Date().getFullYear()} Neemuch Nutribite. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
