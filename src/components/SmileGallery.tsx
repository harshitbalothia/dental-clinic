"use client";

import { motion } from "motion/react";
import Image from "next/image";

const GALLERY_ITEMS = [
  {
    beforeSrc: "https://picsum.photos/seed/smile-before-1/400/400",
    afterSrc: "https://picsum.photos/seed/smile-after-bright-1/400/400",
    beforeAlt: "Before cosmetic treatment - placeholder image",
    afterAlt: "After teeth whitening treatment - placeholder image",
    treatment: "Teeth Whitening",
    duration: "2 visits",
  },
  {
    beforeSrc: "https://picsum.photos/seed/smile-before-2/400/400",
    afterSrc: "https://picsum.photos/seed/smile-after-bright-2/400/400",
    beforeAlt: "Before veneers treatment - placeholder image",
    afterAlt: "After porcelain veneers - placeholder image",
    treatment: "Porcelain Veneers",
    duration: "3 visits",
  },
  {
    beforeSrc: "https://picsum.photos/seed/smile-before-3/400/400",
    afterSrc: "https://picsum.photos/seed/smile-after-bright-3/400/400",
    beforeAlt: "Before dental implant - placeholder image",
    afterAlt: "After dental implant - placeholder image",
    treatment: "Dental Implant",
    duration: "4 months",
  },
];

export default function SmileGallery() {
  return (
    <section
      id="gallery"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          className="max-w-2xl mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            id="gallery-heading"
            className="text-3xl md:text-4xl font-bold text-[#1c1917] tracking-tight mb-4"
          >
            Real results from{" "}
            <span className="text-[#2d8f6f]">real patients</span>
          </h2>
          <p className="text-base md:text-lg text-[#78716c] leading-relaxed">
            These are actual patient outcomes from our cosmetic treatments. Every smile is unique and we tailor each plan to you.
          </p>

          {/* Placeholder notice */}
          <div className="mt-4 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium px-3 py-2 rounded-lg">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Placeholder images - replace with real patient before/after photos (with consent)
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, i) => (
            <motion.div
              key={item.treatment}
              className="flex flex-col gap-3"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Before / After comparison */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1.5">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#f5f3f0]">
                    <Image
                      src={item.beforeSrc}
                      alt={item.beforeAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 17vw"
                    />
                    <div className="absolute top-2 left-2 bg-white/90 text-[#44403c] text-xs font-semibold px-2 py-0.5 rounded-full">
                      Before
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#e8f5ef]">
                    <Image
                      src={item.afterSrc}
                      alt={item.afterAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 17vw"
                    />
                    <div className="absolute top-2 left-2 bg-[#2d8f6f]/90 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                      After
                    </div>
                  </div>
                </div>
              </div>

              {/* Treatment info */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#1c1917]">
                  {item.treatment}
                </span>
                <span className="text-xs text-[#78716c] bg-[#f5f3f0] px-2.5 py-1 rounded-full">
                  {item.duration}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[#78716c] text-sm mb-4">
            Ready to start your smile journey?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 bg-[#2d8f6f] text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-[#247a5e] active:scale-[0.98] transition-all duration-200"
          >
            Book a Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
