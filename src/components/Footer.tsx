"use client";

import { Sparkle } from "@phosphor-icons/react";

const NAV_SECTIONS = [
  {
    label: "Services",
    links: [
      { label: "General Checkups", href: "#services" },
      { label: "Teeth Cleaning", href: "#services" },
      { label: "Cosmetic Dentistry", href: "#services" },
      { label: "Dental Implants", href: "#services" },
      { label: "Pediatric Dentistry", href: "#services" },
      { label: "Emergency Care", href: "#services" },
    ],
  },
  {
    label: "Our Clinic",
    links: [
      { label: "Why Choose Us", href: "#why-us" },
      { label: "Meet the Team", href: "#team" },
      { label: "Patient Reviews", href: "#testimonials" },
      { label: "Smile Gallery", href: "#gallery" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    label: "Visit Us",
    links: [
      { label: "Book Appointment", href: "#contact" },
      { label: "142 Maple Street, Suite 4", href: "#contact" },
      { label: "Chicago, IL 60614", href: "#contact" },
      { label: "(312) 555-1234", href: "tel:+13125551234" },
      { label: "hello@brightersmiles.com", href: "mailto:hello@brightersmiles.com" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Google",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
      </svg>
    ),
  },
];

function handleSmoothScroll(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (href.startsWith("#")) {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Footer() {
  return (
    <footer className="bg-[#1c1917] text-white" aria-label="Site footer">
      {/* Top CTA band */}
      <div className="bg-[#2d8f6f] py-10 px-5 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <div>
            <p className="text-xl md:text-2xl font-bold text-white leading-snug">
              Ready for a smile you love?
            </p>
            <p className="text-sm text-white/80 mt-1">
              We are welcoming new patients. Book today and get a free first-visit assessment.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, "#contact")}
            className="shrink-0 bg-white text-[#2d8f6f] font-bold text-sm px-7 py-3.5 rounded-full hover:bg-[#f0faf5] active:scale-[0.98] transition-all duration-200"
          >
            Book Appointment
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <a
              href="#"
              className="flex items-center gap-2"
              aria-label="Brighter Smiles Dental - home"
            >
              <div className="w-8 h-8 rounded-full bg-[#2d8f6f] flex items-center justify-center shrink-0">
                <Sparkle size={18} weight="fill" color="white" />
              </div>
              <span className="font-semibold text-white text-sm leading-tight">
                Brighter Smiles<br />
                <span className="text-[#2d8f6f] font-medium">Dental</span>
              </span>
            </a>
            <p className="text-sm text-white/60 leading-relaxed max-w-[26ch]">
              Warm, gentle dental care for the whole family since 2009.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#2d8f6f] hover:text-white transition-all duration-200"
                  aria-label={`Follow us on ${social.label}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {NAV_SECTIONS.map((section) => (
            <div key={section.label}>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">
                {section.label}
              </p>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e as React.MouseEvent<HTMLAnchorElement>, link.href)}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>
            &copy; {new Date().getFullYear()} Brighter Smiles Dental. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white/70 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/70 transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white/70 transition-colors duration-200">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
