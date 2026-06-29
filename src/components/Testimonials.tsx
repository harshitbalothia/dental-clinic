"use client";

import { motion } from "motion/react";

const TESTIMONIALS = [
  {
    name: "Priya R.",
    location: "Chicago, IL",
    rating: 5,
    text: "I have been terrified of the dentist my whole life. Dr. Patel was so patient and explained every step before doing it. I actually left feeling proud of myself. Already booked my next appointment.",
    service: "General Checkup",
    initials: "PR",
    color: "#e8f5ef",
    textColor: "#2d8f6f",
  },
  {
    name: "Tom & Kids Whitfield",
    location: "Evanston, IL",
    rating: 5,
    text: "Dr. Sam is a miracle worker with kids. My 7-year-old used to cry before every appointment. Now she asks when she gets to go back. Cannot recommend the pediatric team enough.",
    service: "Pediatric Dentistry",
    initials: "TW",
    color: "#fff0f8",
    textColor: "#c94f8a",
  },
  {
    name: "Marcus J.",
    location: "Oak Park, IL",
    rating: 5,
    text: "Got two implants done by Dr. Hoffmann. The whole process was way more comfortable than I expected and the results are incredible. Nobody can tell they are not my real teeth.",
    service: "Dental Implants",
    initials: "MJ",
    color: "#eef2ff",
    textColor: "#4f6bed",
  },
  {
    name: "Sofia Nakamura",
    location: "Chicago, IL",
    rating: 5,
    text: "Had a dental emergency on a Saturday - cracked a tooth at brunch. They got me in within two hours. The staff were so calm and reassuring, I barely felt any pain. Absolute lifesavers.",
    service: "Emergency Care",
    initials: "SN",
    color: "#fff4f4",
    textColor: "#dc2626",
  },
  {
    name: "Derek & Amara Cole",
    location: "Naperville, IL",
    rating: 5,
    text: "We moved our whole family here after one visit. The office is beautiful, the team remembers your name, and they are wonderful with our three-year-old. It feels nothing like a dentist.",
    service: "Family Dentistry",
    initials: "DC",
    color: "#fdf3ee",
    textColor: "#e8734a",
  },
  {
    name: "Rashida T.",
    location: "Chicago, IL",
    rating: 5,
    text: "The teeth whitening results were beyond what I hoped for. Dr. Patel matched the exact shade I wanted and was honest about what was achievable. My confidence has genuinely improved.",
    service: "Cosmetic Dentistry",
    initials: "RT",
    color: "#fef9ec",
    textColor: "#d4a017",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 12 12" fill="#f59e0b" aria-hidden="true">
          <path d="M6 0.5l1.545 3.13 3.455.502-2.5 2.436.59 3.432L6 8.385 2.91 10l.59-3.432L1 4.132l3.455-.502L6 .5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-[#faf8f4]"
      aria-labelledby="testimonials-heading"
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
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-bold text-[#1c1917] tracking-tight mb-4"
          >
            Patients who came nervous,{" "}
            <span className="text-[#2d8f6f]">left smiling</span>
          </h2>
          <p className="text-base md:text-lg text-[#78716c] leading-relaxed">
            Real words from real patients. We are proud that so many of our best reviews come from people who almost did not come in.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={t.name}
              className="bg-white rounded-2xl border border-[#e8e2d9] p-6 flex flex-col gap-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="flex items-start justify-between gap-3">
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{
                    backgroundColor: t.color,
                    color: t.textColor,
                  }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                {/* Service pill */}
                <span className="text-xs font-medium text-[#78716c] bg-[#f5f3f0] px-2.5 py-1 rounded-full">
                  {t.service}
                </span>
              </div>

              <StarRating count={t.rating} />

              <p className="text-sm text-[#44403c] leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              <footer className="pt-2 border-t border-[#e8e2d9]">
                <cite className="not-italic">
                  <span className="text-sm font-semibold text-[#1c1917]">
                    {t.name}
                  </span>
                  <span className="text-xs text-[#78716c] ml-2">
                    {t.location}
                  </span>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Summary stats */}
        <motion.div
          className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="text-3xl font-bold text-[#2d8f6f]">4.9</p>
            <p className="text-sm text-[#78716c] mt-1">Average rating</p>
          </div>
          <div className="border-x border-[#e8e2d9]">
            <p className="text-3xl font-bold text-[#2d8f6f]">200+</p>
            <p className="text-sm text-[#78716c] mt-1">Verified reviews</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#2d8f6f]">98%</p>
            <p className="text-sm text-[#78716c] mt-1">Would recommend</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
