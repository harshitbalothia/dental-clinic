"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "@phosphor-icons/react";

const FAQS = [
  {
    q: "Do you accept nervous or anxious patients?",
    a: "Absolutely - this is one of our specialties. We go at your pace, explain everything before we do it, and offer a range of comfort options including topical numbing gel, nitrous oxide (laughing gas), and regular check-ins throughout your appointment. Many of our most loyal patients were convinced they would never be able to come back to a dentist.",
  },
  {
    q: "What insurance plans do you accept?",
    a: "We accept most major PPO dental insurance plans including Delta Dental, Cigna, Aetna, MetLife, Guardian, and United Concordia. We also offer in-house savings plans and flexible payment arrangements for patients without insurance. Contact us and we will verify your benefits before your first visit.",
  },
  {
    q: "How often should I come in for a checkup?",
    a: "For most patients, we recommend a checkup and cleaning every six months. However, some patients with gum disease, a history of cavities, or other conditions may benefit from more frequent visits. We will give you a personalized recommendation at your first appointment.",
  },
  {
    q: "At what age should my child first see a dentist?",
    a: "The American Academy of Pediatric Dentistry recommends a child's first dental visit by their first birthday, or within six months of their first tooth appearing. Early visits help children feel comfortable with the dental environment and allow us to catch any development concerns early.",
  },
  {
    q: "What should I do if I have a dental emergency?",
    a: "Call us immediately at (312) 555-1234. We offer same-day emergency slots Monday through Saturday. If you call after hours, follow the voicemail instructions to reach our on-call clinician. For a knocked-out tooth, keep it moist (in milk or between your cheek and gum) and get to us within an hour for the best chance of saving it.",
  },
  {
    q: "How long does a typical appointment take?",
    a: "A routine checkup and cleaning typically takes 45 to 60 minutes. Cosmetic consultations are usually 30 minutes. Treatment appointments vary depending on the procedure - we will always give you a time estimate when booking. We run on schedule, so your time is respected.",
  },
  {
    q: "Do you offer teeth whitening?",
    a: "Yes. We offer both in-office whitening (dramatic results in about an hour) and take-home whitening kits with custom trays. During a consultation, Dr. Patel will review your dental history, discuss realistic shade goals, and recommend the best option for your teeth.",
  },
  {
    q: "Is parking available?",
    a: "Yes - we have a dedicated parking lot behind the building with free patient parking. We are also a 5-minute walk from the Maple Street train station and on the Route 12 bus line.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof FAQS)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-[#e8e2d9] last:border-b-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left group cursor-pointer"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-[#1c1917] group-hover:text-[#2d8f6f] transition-colors duration-200 leading-snug">
          {faq.q}
        </span>
        <span
          className="shrink-0 w-8 h-8 rounded-full bg-[#e8f5ef] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#2d8f6f] group-hover:text-white"
          aria-hidden="true"
        >
          {open ? (
            <Minus size={16} weight="bold" color={open ? "white" : "#2d8f6f"} className="group-hover:text-white" />
          ) : (
            <Plus size={16} weight="bold" color="#2d8f6f" className="group-hover:text-white" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-5 text-sm text-[#78716c] leading-relaxed max-w-[65ch]">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-[#faf8f4]"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20">
          {/* Left: heading */}
          <motion.div
            className="lg:sticky lg:top-28 lg:self-start"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              id="faq-heading"
              className="text-3xl md:text-4xl font-bold text-[#1c1917] tracking-tight mb-4"
            >
              Questions we{" "}
              <span className="text-[#2d8f6f]">hear all the time</span>
            </h2>
            <p className="text-base text-[#78716c] leading-relaxed mb-6">
              No question is too small. If you do not see your answer here, just give us a call - we are happy to chat.
            </p>
            <a
              href="tel:+13125551234"
              className="inline-flex items-center gap-2 text-[#2d8f6f] font-semibold text-sm hover:underline"
            >
              (312) 555-1234
            </a>
          </motion.div>

          {/* Right: accordion */}
          <div className="divide-y-0">
            {FAQS.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
