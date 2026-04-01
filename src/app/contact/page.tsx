import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "./ContactForm";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { HiMail, HiLocationMarker } from "react-icons/hi";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Neemuch Nutribite. Chat on WhatsApp or send us a message.",
  openGraph: {
    title: "Contact Us | Neemuch Nutribite",
    description: "Get in touch with Neemuch Nutribite.",
  },
};

export default function ContactPage() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "919XXXXXXXXX";

  return (
    <section className="pt-28 pb-16 bg-parchment">
      <div className="mx-auto max-w-5xl px-6">
        <AnimatedSection className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
            Get in Touch
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-text-primary md:text-5xl">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-3 text-text-secondary">
            Questions, bulk orders, or just to say hello — we&apos;re here to
            help.
          </p>
        </AnimatedSection>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Form */}
          <AnimatedSection>
            <div className="rounded-2xl bg-white p-8 shadow-sm border border-terracotta/10">
              <h2 className="mb-6 font-display text-xl font-semibold text-text-primary">
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </AnimatedSection>

          {/* Sidebar */}
          <AnimatedSection delay={0.1}>
            <div className="space-y-6">
              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-whatsapp p-6 text-white transition-all hover:bg-whatsapp/90 hover:shadow-lg"
              >
                <FaWhatsapp className="h-10 w-10 shrink-0" />
                <div>
                  <p className="text-lg font-semibold">
                    Chat with us on WhatsApp
                  </p>
                  <p className="text-sm text-white/80">
                    Quick replies, order updates &amp; support
                  </p>
                </div>
              </a>

              {/* Contact info */}
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-terracotta/10 space-y-4">
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  Reach Us
                </h3>
                <div className="flex items-start gap-3 text-sm text-text-secondary">
                  <HiLocationMarker className="h-5 w-5 shrink-0 text-green-brand mt-0.5" />
                  <p>Neemuch, Madhya Pradesh, India</p>
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <HiMail className="h-5 w-5 shrink-0 text-green-brand" />
                  <p>hello@neemuchnutribite.com</p>
                </div>
              </div>

              {/* Social */}
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-terracotta/10">
                <h3 className="mb-4 font-display text-lg font-semibold text-text-primary">
                  Follow Us
                </h3>
                <a
                  href="https://www.instagram.com/neemuchnutribites/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-parchment px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-terracotta/10"
                >
                  <FaInstagram className="h-5 w-5 text-terracotta" />
                  @neemuchnutribite
                </a>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-2xl border border-terracotta/10 shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117743.89954861975!2d74.8!3d24.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3964b5e0c1c1c1c1%3A0x1!2sNeemuch%2C+Madhya+Pradesh!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Neemuch, Madhya Pradesh"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
