"use client";

import { motion } from "framer-motion";
import { GiWheat } from "react-icons/gi";
import { MdVerified, MdDoNotDisturb, MdNature } from "react-icons/md";

const features = [
  { icon: MdNature, text: "100% Natural" },
  { icon: MdDoNotDisturb, text: "No Preservatives" },
  { icon: GiWheat, text: "MP Sourced" },
  { icon: MdVerified, text: "Lab Tested" },
];

export default function FeatureStrip() {
  return (
    <section className="border-y border-terracotta/10 bg-white py-8">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.text}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-brand/10">
              <feature.icon className="h-5 w-5 text-green-brand" />
            </div>
            <span className="text-sm font-semibold text-text-primary">
              {feature.text}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
