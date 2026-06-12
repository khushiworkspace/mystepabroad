"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteData";

const navLinks = [
  { label: "Home",         href: "#home" },
  { label: "Services",     href: "#services" },
  { label: "Countries",    href: "#countries" },
  { label: "Why Us",       href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ",          href: "#faq" },
  { label: "Contact",      href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-[#1A56A4]">My</span>
          <span className="text-2xl font-bold text-[#E8A020]">Step</span>
          <span className="text-2xl font-bold text-[#1A56A4]">Abroad</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-700 hover:text-[#1A56A4] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-1.5 bg-[#1A56A4] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#133d7a] transition-colors"
          >
            <Phone size={14} />
            Call Us
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-700"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4 shadow-lg">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-[#1A56A4]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-1.5 bg-[#1A56A4] text-white text-sm font-semibold px-4 py-2 rounded-full w-fit"
          >
            <Phone size={14} />
            Call Us
          </a>
        </div>
      )}
    </header>
  );
}
