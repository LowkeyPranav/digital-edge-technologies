"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "Solutions", href: "#solutions" },
  { label: "Sectors", href: "#industries" },
  { label: "Track Record", href: "#track-record" },
  { label: "About", href: "#approach" },
];

function Logo() {
  return (
    <a href="#home" className="group inline-flex items-start gap-1.5" aria-label="Digital Edge Technologies home">
      <span className="flex items-baseline text-[1.45rem] font-medium leading-none tracking-[-0.03em]">
        <span className="text-[#101820]">digital</span>
        <span className="text-[#078f88]">ed</span>
        <span className="text-[#101820]">ge</span>
      </span>
      <span className="mt-1 block text-[0.5rem] font-medium uppercase leading-none tracking-[0.32em] text-[#101820]/70">
        technologies
      </span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 220], ["rgba(255,255,255,0)", "rgba(255,255,255,0.78)"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      data-motion-starter
      style={{ background: bg }}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-500"
    >
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[0.85rem] font-medium text-[#101820]/70 transition-colors hover:text-[#101820]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-full bg-[#101820] px-5 py-2.5 text-[0.82rem] font-medium text-white transition-all duration-300 hover:bg-[#0b4f4c] hover:shadow-[0_10px_30px_-12px_rgba(16,24,32,0.7)] md:inline-flex"
          >
            Contact Us
            <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
              ↗
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#101820]/12 text-[#101820] md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="flex h-3 w-4 flex-col justify-between">
              <span className={`h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-px w-full bg-current ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden border-t border-transparent md:hidden"
      >
        <nav className="flex flex-col gap-1 px-5 pb-6 pt-2" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-base font-medium text-[#101820]/80 hover:bg-white/60"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#101820] px-5 py-3 text-sm font-medium text-white"
          >
            Contact Us
          </a>
        </nav>
      </motion.div>

      {scrolled && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#101820]/8" />}
      <span className="sr-only">{open ? "Menu open" : "Menu closed"}</span>
    </motion.header>
  );
}