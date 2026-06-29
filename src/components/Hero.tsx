"use client";

import { motion } from "motion/react";
import { Phone, CalendarCheck, ArrowDown } from "@phosphor-icons/react";
import Image from "next/image";

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[100dvh] flex items-center bg-[#faf8f4] overflow-hidden pt-16"
      aria-label="Hero"
    >
      {/* Soft background blob */}
      <div
        className="absolute top-0 right-0 w-[55%] h-full bg-[#e8f5ef] rounded-bl-[80px] hidden md:block"
        aria-hidden="true"
      />
      {/* Small decorative circles */}
      <div
        className="absolute top-24 left-[48%] w-4 h-4 rounded-full bg-[#2d8f6f]/20 hidden md:block"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-32 left-[42%] w-6 h-6 rounded-full bg-[#e8734a]/20 hidden md:block"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 w-full py-12 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Left: copy */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-[#e8f5ef] text-[#2d8f6f] text-sm font-medium px-4 py-1.5 rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-[#2d8f6f] animate-pulse inline-block" aria-hidden="true" />
              Now welcoming new patients
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-[#1c1917] leading-[1.1] tracking-tight">
              A smile you&rsquo;ll love,{" "}
              <span className="text-[#2d8f6f]">care you&rsquo;ll feel</span>
            </h1>

            <p className="text-base md:text-lg text-[#78716c] leading-relaxed max-w-[48ch]">
              Gentle, modern dentistry for the whole family. We make every visit comfortable - especially for nervous patients and little ones.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => handleScroll("#contact")}
                className="inline-flex items-center justify-center gap-2 bg-[#2d8f6f] text-white font-semibold text-base px-7 py-3.5 rounded-full hover:bg-[#247a5e] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <CalendarCheck size={20} weight="bold" />
                Book Appointment
              </button>
              <a
                href="tel:+13125551234"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#1c1917] font-semibold text-base px-7 py-3.5 rounded-full border border-[#e8e2d9] hover:border-[#2d8f6f] hover:text-[#2d8f6f] active:scale-[0.98] transition-all duration-200"
              >
                <Phone size={20} weight="bold" />
                Call Us Now
              </a>
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-[#78716c]">
              <span className="flex items-center gap-1.5">
                <span className="text-[#2d8f6f] font-semibold">500+</span> happy patients
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#2d8f6f] font-semibold">15+</span> years experience
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#2d8f6f] font-semibold">4.9</span> star rating
              </span>
            </div>
          </motion.div>

          {/* Right: image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] md:aspect-[4/4.5] shadow-xl">
              {/* Placeholder hero image - replace with real photography */}
              <Image
                src="https://picsum.photos/seed/dental-family-friendly/800/900"
                alt="A friendly dentist smiling with a young patient in a bright, welcoming dental office"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay card */}
              <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#e8f5ef] flex items-center justify-center shrink-0">
                    <CalendarCheck size={20} weight="fill" color="#2d8f6f" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1c1917]">Next opening: Tomorrow, 9:00 AM</p>
                    <p className="text-xs text-[#78716c]">Same-day emergency appointments available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -left-4 md:-left-8 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
              <span className="text-2xl font-bold text-[#2d8f6f]">4.9</span>
              <div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b" aria-hidden="true">
                      <path d="M6 0.5l1.545 3.13 3.455.502-2.5 2.436.59 3.432L6 8.385 2.91 10l.59-3.432L1 4.132l3.455-.502L6 .5z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-[#78716c] mt-0.5">200+ reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={20} color="#78716c" />
        </motion.div>
      </motion.div>
    </section>
  );
}
