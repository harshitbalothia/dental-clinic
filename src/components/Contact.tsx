"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Clock, EnvelopeSimple, CheckCircle } from "@phosphor-icons/react";

const HOURS = [
  { day: "Monday - Thursday", hours: "8:00 AM - 6:00 PM" },
  { day: "Friday", hours: "8:00 AM - 5:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: wire up to your form backend / email service
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="contact-heading"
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
            id="contact-heading"
            className="text-3xl md:text-4xl font-bold text-[#1c1917] tracking-tight mb-4"
          >
            Let&rsquo;s get you{" "}
            <span className="text-[#2d8f6f]">booked in</span>
          </h2>
          <p className="text-base md:text-lg text-[#78716c] leading-relaxed">
            Fill in the form and we will call you back within a few hours to confirm your appointment - no automated systems, just a real person.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-start">

          {/* Left: form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {submitted ? (
              <div className="bg-[#e8f5ef] rounded-3xl p-10 flex flex-col items-center text-center gap-4">
                <CheckCircle size={48} weight="fill" color="#2d8f6f" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#1c1917]">
                  We got your message!
                </h3>
                <p className="text-sm text-[#78716c] leading-relaxed max-w-sm">
                  A member of our team will call you within a few hours to confirm your appointment. We look forward to meeting you.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", service: "", message: "" }); }}
                  className="mt-2 text-sm font-semibold text-[#2d8f6f] hover:underline cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                noValidate
                aria-label="Appointment request form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-[#1c1917]">
                      Full name <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder="Jane Smith"
                      className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#2d8f6f] focus:ring-2 focus:ring-[#2d8f6f]/20 transition-all duration-200 bg-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-sm font-medium text-[#1c1917]">
                      Phone number <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      autoComplete="tel"
                      placeholder="(312) 555-0000"
                      className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#2d8f6f] focus:ring-2 focus:ring-[#2d8f6f]/20 transition-all duration-200 bg-white"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-[#1c1917]">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="jane@example.com"
                    className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#2d8f6f] focus:ring-2 focus:ring-[#2d8f6f]/20 transition-all duration-200 bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service" className="text-sm font-medium text-[#1c1917]">
                    What brings you in?
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3 text-sm text-[#1c1917] focus:outline-none focus:border-[#2d8f6f] focus:ring-2 focus:ring-[#2d8f6f]/20 transition-all duration-200 bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Select a service...</option>
                    <option value="checkup">General Checkup &amp; Cleaning</option>
                    <option value="cosmetic">Cosmetic Dentistry</option>
                    <option value="implants">Dental Implants</option>
                    <option value="pediatric">Pediatric (Kids) Dentistry</option>
                    <option value="emergency">Emergency Care</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-[#1c1917]">
                    Anything you want us to know?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="e.g. I have dental anxiety, preferred appointment times, current symptoms..."
                    className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#2d8f6f] focus:ring-2 focus:ring-[#2d8f6f]/20 transition-all duration-200 bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#2d8f6f] text-white font-semibold text-base py-4 rounded-full hover:bg-[#247a5e] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  Request Appointment
                </button>
                <p className="text-xs text-[#78716c] text-center">
                  We will call you back within a few hours. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>

          {/* Right: info + map */}
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Map placeholder */}
            <div
              className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#e8f5ef] border border-[#e8e2d9]"
              aria-label="Map placeholder - replace with real Google Maps embed"
            >
              {/* Placeholder map - replace with real Google Maps iframe */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#78716c]">
                <MapPin size={36} weight="duotone" color="#2d8f6f" aria-hidden="true" />
                <p className="text-sm font-medium text-center px-4">
                  Map placeholder<br />
                  <span className="text-xs font-normal">Replace with a Google Maps embed</span>
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#2d8f6f] font-semibold hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e8f5ef] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} weight="duotone" color="#2d8f6f" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1c1917]">Address</p>
                  <p className="text-sm text-[#78716c]">
                    142 Maple Street, Suite 4<br />Chicago, IL 60614
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e8f5ef] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={18} weight="duotone" color="#2d8f6f" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1c1917]">Phone</p>
                  <a
                    href="tel:+13125551234"
                    className="text-sm text-[#2d8f6f] hover:underline"
                  >
                    (312) 555-1234
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e8f5ef] flex items-center justify-center shrink-0 mt-0.5">
                  <EnvelopeSimple size={18} weight="duotone" color="#2d8f6f" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1c1917]">Email</p>
                  <a
                    href="mailto:hello@brightersmiles.com"
                    className="text-sm text-[#2d8f6f] hover:underline"
                  >
                    hello@brightersmiles.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e8f5ef] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={18} weight="duotone" color="#2d8f6f" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1c1917] mb-2">Hours</p>
                  <dl className="flex flex-col gap-1">
                    {HOURS.map(({ day, hours }) => (
                      <div key={day} className="flex justify-between gap-4 text-sm">
                        <dt className="text-[#78716c]">{day}</dt>
                        <dd
                          className={`font-medium ${
                            hours === "Closed" ? "text-[#a8a29e]" : "text-[#1c1917]"
                          }`}
                        >
                          {hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
