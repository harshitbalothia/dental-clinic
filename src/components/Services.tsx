"use client";

import { motion } from "motion/react";
import {
  Stethoscope,
  Sparkle,
  Star,
  FirstAid,
  Baby,
  Tooth,
} from "@phosphor-icons/react";

const SERVICES = [
  {
    icon: Stethoscope,
    title: "General Checkups",
    description:
      "Regular exams and x-rays to keep your teeth healthy and catch any issues early.",
    color: "#e8f5ef",
    iconColor: "#2d8f6f",
    tag: "Most popular",
  },
  {
    icon: Sparkle,
    title: "Teeth Cleaning",
    description:
      "Professional cleanings that leave your mouth feeling fresh and your smile sparkling.",
    color: "#fdf3ee",
    iconColor: "#e8734a",
    tag: null,
  },
  {
    icon: Star,
    title: "Cosmetic Dentistry",
    description:
      "Whitening, veneers, and bonding to give you the confident smile you deserve.",
    color: "#fef9ec",
    iconColor: "#d4a017",
    tag: null,
  },
  {
    icon: Tooth,
    title: "Dental Implants",
    description:
      "Natural-looking, long-lasting implants that restore your smile and bite function.",
    color: "#eef2ff",
    iconColor: "#4f6bed",
    tag: null,
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    description:
      "Kid-friendly care in a calm, fun environment that builds positive dental habits from day one.",
    color: "#fff0f8",
    iconColor: "#c94f8a",
    tag: "Great for kids",
  },
  {
    icon: FirstAid,
    title: "Emergency Care",
    description:
      "Toothache or dental injury? We offer same-day emergency appointments when you need us most.",
    color: "#fff4f4",
    iconColor: "#dc2626",
    tag: "Same-day",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          className="max-w-2xl mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            id="services-heading"
            className="text-3xl md:text-4xl font-bold text-[#1c1917] tracking-tight mb-4"
          >
            Everything your smile needs,{" "}
            <span className="text-[#2d8f6f]">all in one place</span>
          </h2>
          <p className="text-base md:text-lg text-[#78716c] leading-relaxed">
            From routine cleanings to full smile makeovers, our caring team
            handles it all with a gentle touch.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                className="relative group rounded-2xl border border-[#e8e2d9] p-6 hover:border-[#2d8f6f]/30 hover:shadow-lg transition-all duration-300 bg-white"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
              >
                {/* Tag */}
                {service.tag && (
                  <span className="absolute top-4 right-4 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#e8f5ef] text-[#2d8f6f]">
                    {service.tag}
                  </span>
                )}

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: service.color }}
                >
                  <Icon
                    size={24}
                    weight="duotone"
                    color={service.iconColor}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-lg font-semibold text-[#1c1917] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#78716c] leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
