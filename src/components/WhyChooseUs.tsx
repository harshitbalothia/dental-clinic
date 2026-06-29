"use client";

import { motion } from "motion/react";
import {
  ShieldCheck,
  Heartbeat,
  Certificate,
  CurrencyDollar,
  Clock,
  Smiley,
} from "@phosphor-icons/react";
import Image from "next/image";

const TRUST_ITEMS = [
  {
    icon: Certificate,
    title: "Experienced, board-certified dentists",
    description: "Our team brings over 15 years of combined experience across all areas of dentistry.",
  },
  {
    icon: Heartbeat,
    title: "Comfort-first, pain-free care",
    description: "We use the latest techniques and gentle anaesthesia to keep every appointment stress-free.",
  },
  {
    icon: ShieldCheck,
    title: "Modern, sterilized equipment",
    description: "State-of-the-art technology means more accurate diagnoses and faster treatments.",
  },
  {
    icon: CurrencyDollar,
    title: "Most insurance plans accepted",
    description: "We work with major insurers and offer flexible payment plans so cost is never a barrier.",
  },
  {
    icon: Clock,
    title: "Convenient hours, easy booking",
    description: "Early morning, evening, and weekend slots available. Book online in under a minute.",
  },
  {
    icon: Smiley,
    title: "Loved by nervous patients",
    description: "We specialize in patient anxiety. Many of our best reviews come from first-time visitors who were scared to come in.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-20 md:py-28 bg-[#faf8f4]"
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: image */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3.6] shadow-xl">
              {/* Placeholder - replace with real clinic photography */}
              <Image
                src="https://picsum.photos/seed/dental-modern-clinic/800/720"
                alt="A bright, modern dental treatment room with comfortable patient chair and friendly staff"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 md:right-6 bg-white rounded-2xl shadow-xl p-5 max-w-[200px]">
              <p className="text-4xl font-bold text-[#2d8f6f]">98%</p>
              <p className="text-sm text-[#78716c] mt-1 leading-snug">
                of patients say they felt relaxed during their visit
              </p>
            </div>
          </motion.div>

          {/* Right: trust signals */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              id="why-us-heading"
              className="text-3xl md:text-4xl font-bold text-[#1c1917] tracking-tight mb-4"
            >
              Why families choose{" "}
              <span className="text-[#2d8f6f]">Brighter Smiles</span>
            </h2>
            <p className="text-base md:text-lg text-[#78716c] leading-relaxed mb-10">
              We built this practice around one idea: dental care should feel warm, not clinical.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TRUST_ITEMS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    className="flex flex-col gap-2"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#e8f5ef] flex items-center justify-center shrink-0">
                      <Icon size={18} weight="duotone" color="#2d8f6f" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#1c1917] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#78716c] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
