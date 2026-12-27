"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const industries = [
  "Government",
  "Public Infrastructure",
  "Law Enforcement",
  "Civic Administration",
  "Transportation",
  "Smart Mobility",
  "Education",
  "Skill Development",
  "Healthcare",
  "Pharmaceuticals",
  "BFSI",
  "Retail",
  "Large Enterprises",
];

function IndustryCard({ name }: { name: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-motion-starter
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel min-w-[220px] flex-1 p-5"
      style={{ rotate: (industries.indexOf(name) % 2 ? 1 : -1) * 1.1 }}
    >
      <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[#078f88]">Sector</p>
      <p className="mt-2 text-base font-semibold leading-snug tracking-[-0.01em]">{name}</p>
      <p className="mt-2 text-xs leading-relaxed text-[#667085]">
        Technology support for critical operations and long-lived infrastructure.
      </p>
    </motion.div>
  );
}

export function Industries() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        const node = el as Element;
        gsap.fromTo(
          node,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 90%", once: true },
          },
        );
      });

      gsap.to("[data-ribbon]", {
        scaleX: 0.94,
        skewX: 2,
        ease: "none",
        scrollTrigger: {
          trigger: "#industries",
          start: "top 80%",
          end: "bottom 70%",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="industries" ref={sectionRef} className="relative scroll-mt-24 overflow-hidden bg-white py-28 sm:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-[900px] text-center">
          <p className="eyebrow">Sectors</p>
          <h2 className="section-title mt-4">Technology That Supports Critical Industries.</h2>
          <p className="mx-auto mt-6 max-w-[680px] text-[1.05rem] leading-relaxed text-[#667085]">
            The same disciplined approach applied across public and private
            environments where uptime, security and auditability matter.
          </p>
        </div>

        <div data-ribbon data-motion-starter className="mt-16 flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center">
          {industries.map((name) => (
            <IndustryCard key={name} name={name} />
          ))}
        </div>

        <div data-reveal className="mt-12 grid gap-4 rounded-3xl border border-[#101820]/10 bg-white/60 p-8 backdrop-blur-xl md:grid-cols-3">
          {[
            {
              title: "Public sector",
              text: "Government, law enforcement, courts and civic administration work with strict confidentiality and audit trails.",
            },
            {
              title: "Mobility and infrastructure",
              text: "Transport, smart mobility and public infrastructure need reliable networking and surveillance across sites.",
            },
            {
              title: "Regulated private sector",
              text: "Healthcare, pharmaceuticals, BFSI, retail and large enterprises work with data protection and compliance controls.",
            },
          ].map((item) => (
            <div key={item.title}>
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#667085]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}