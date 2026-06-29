"use client";

import { motion } from "motion/react";
import Image from "next/image";

const TEAM = [
  {
    name: "Dr. Maya Patel",
    role: "Lead Dentist & Founder",
    specialty: "General & Cosmetic Dentistry",
    bio: "Dr. Patel founded Brighter Smiles with the belief that a kind, patient approach transforms dental anxiety into confidence. She has 16 years of experience and a special gift for putting nervous patients at ease.",
    image: "https://picsum.photos/seed/dentist-maya-patel/400/480",
    alt: "Dr. Maya Patel, Lead Dentist, smiling warmly in professional attire",
  },
  {
    name: "Dr. Samuel Okonkwo",
    role: "Pediatric Specialist",
    specialty: "Pediatric & Preventive Dentistry",
    bio: "Dr. Sam has a talent for making kids actually enjoy their dental visits. With 11 years focused on little smiles, he's known for his patience, humor, and ability to turn dental fear into high-fives.",
    image: "https://picsum.photos/seed/dentist-samuel-okonkwo/400/480",
    alt: "Dr. Samuel Okonkwo, Pediatric Specialist, in a bright treatment room",
  },
  {
    name: "Dr. Lena Hoffmann",
    role: "Restorative Specialist",
    specialty: "Implants & Restorative Dentistry",
    bio: "Dr. Hoffmann brings precision and artistry to every restoration. Her patients consistently remark that their implants look and feel completely natural. She trained in both Germany and the US.",
    image: "https://picsum.photos/seed/dentist-lena-hoffmann/400/480",
    alt: "Dr. Lena Hoffmann, Restorative Specialist, reviewing dental x-rays",
  },
];

export default function Team() {
  return (
    <section
      id="team"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="team-heading"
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
            id="team-heading"
            className="text-3xl md:text-4xl font-bold text-[#1c1917] tracking-tight mb-4"
          >
            Meet the people behind{" "}
            <span className="text-[#2d8f6f]">your smile</span>
          </h2>
          <p className="text-base md:text-lg text-[#78716c] leading-relaxed">
            Our dentists are more than clinicians - they genuinely care about your comfort and wellbeing at every visit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              className="group flex flex-col"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Photo */}
              <div className="relative rounded-3xl overflow-hidden aspect-[3/3.6] mb-5 bg-[#e8f5ef]">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Specialty pill on hover */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <p className="text-xs font-semibold text-[#2d8f6f] text-center">
                    {member.specialty}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col gap-2">
                <div>
                  <h3 className="text-lg font-bold text-[#1c1917]">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#2d8f6f]">
                    {member.role}
                  </p>
                </div>
                <p className="text-sm text-[#78716c] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
