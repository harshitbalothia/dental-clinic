"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { List, X, Sparkle } from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Our Team", href: "#team" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "rgba(250, 248, 244, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(28,25,23,0.08)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            aria-label="Brighter Smiles Dental - Home"
          >
            <div className="w-8 h-8 rounded-full bg-[#2d8f6f] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <Sparkle size={18} weight="fill" color="white" />
            </div>
            <span className="font-semibold text-[#1c1917] text-base leading-tight">
              Brighter<br />
              <span className="text-[#2d8f6f] text-sm font-medium">Smiles Dental</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-medium text-[#44403c] hover:text-[#2d8f6f] rounded-full hover:bg-[#e8f5ef] transition-all duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+13125551234"
              className="text-sm font-medium text-[#44403c] hover:text-[#2d8f6f] transition-colors duration-200"
            >
              (312) 555-1234
            </a>
            <button
              onClick={() => handleNavClick("#contact")}
              className="bg-[#2d8f6f] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#247a5e] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 rounded-full hover:bg-[#e8f5ef] transition-colors duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={22} weight="bold" color="#1c1917" />
            ) : (
              <List size={22} weight="bold" color="#1c1917" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <motion.div
        className="fixed inset-0 z-40 lg:hidden bg-[#faf8f4]"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -10 }}
        style={{ pointerEvents: menuOpen ? "auto" : "none" }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <div className="pt-20 px-6 pb-8 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="w-full text-left px-4 py-3.5 text-lg font-medium text-[#1c1917] hover:text-[#2d8f6f] hover:bg-[#e8f5ef] rounded-2xl transition-all duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="mt-4 pt-4 border-t border-[#e8e2d9] flex flex-col gap-3">
            <a
              href="tel:+13125551234"
              className="text-center text-base font-medium text-[#44403c]"
            >
              (312) 555-1234
            </a>
            <button
              onClick={() => handleNavClick("#contact")}
              className="w-full bg-[#2d8f6f] text-white text-base font-semibold py-3.5 rounded-full hover:bg-[#247a5e] transition-colors duration-200 cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
