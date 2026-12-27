"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const leftCards = [
  {
    title: "Consultancy Services",
    meta: "RFP analysis · Tender strategy · Project facilitation",
    icon: "layers",
    pos: "left-[4%] top-[16%]",
    w: "w-[232px]",
    rot: "-5deg",
    delay: 0,
  },
  {
    title: "Networking Solutions",
    meta: "Active & passive · LAN, WAN, SD-WAN",
    icon: "nodes",
    pos: "left-[7%] top-[46%]",
    w: "w-[250px]",
    rot: "3deg",
    delay: 0.12,
  },
  {
    title: "Security Printing & MPS",
    meta: "Confidential printing · OMR · QR/RFID labels",
    icon: "printer",
    pos: "left-[2%] top-[72%]",
    w: "w-[236px]",
    rot: "-3deg",
    delay: 0.24,
  },
];

const rightCards = [
  {
    title: "Security as a Service",
    meta: "24/7 monitoring · DLP · IAM · Encryption",
    icon: "shield",
    pos: "right-[3%] top-[14%]",
    w: "w-[244px]",
    rot: "4deg",
    delay: 0.06,
  },
  {
    title: "Network Security & Surveillance",
    meta: "CCTV · AI video analytics · Access control",
    icon: "camera",
    pos: "right-[6%] top-[43%]",
    w: "w-[252px]",
    rot: "-4deg",
    delay: 0.18,
  },
  {
    title: "Data as a Service",
    meta: "AI metadata tagging · Real-time access · Dashboards",
    icon: "database",
    pos: "right-[2%] top-[70%]",
    w: "w-[232px]",
    rot: "5deg",
    delay: 0.3,
  },
];

const rightExtra = {
  title: "Risk, Compliance & AMC",
  meta: "Regulatory risk · ISO controls · Uptime management",
  icon: "check",
  pos: "right-[10%] bottom-[4%]",
  w: "w-[240px]",
  rot: "-2deg",
  delay: 0.42,
};

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    layers: (
      <>
        <path d="M12 4 3 9l9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16 9 5 9-5" />
      </>
    ),
    nodes: (
      <>
        <circle cx="12" cy="5" r="2.2" />
        <circle cx="5" cy="16" r="2.2" />
        <circle cx="19" cy="16" r="2.2" />
        <path d="M12 7v4M12 11l-4 3M12 11l4 3" />
      </>
    ),
    printer: (
      <>
        <path d="M6 8V4h12v4" />
        <rect x="3" y="8" width="18" height="9" rx="2" />
        <path d="M3 14h18v6H3z" />
        <circle cx="9" cy="18" r="1" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 5 6v6c0 5 3.5 8.4 7 10 3.5-1.6 7-5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    camera: (
      <>
        <path d="M4 8h4l2-3h4l2 3h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z" />
        <circle cx="12" cy="14" r="3.2" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
        <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-[#078f88]" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-float]",
        { y: 0 },
        { y: -12, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.6 },
      );

      gsap.to("[data-lift]", {
        y: -14,
        rotate: "+=2",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "top 20%",
          scrub: 1,
        },
      });

      gsap.to("[data-freeze]", {
        y: 40,
        rotate: "-=2",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "top 15%",
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 surface-grid opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 h-[70vh] w-[70vh] rounded-full bg-[#078f88]/5 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col px-5 pt-32 pb-24 sm:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: -12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          data-motion-starter
          className="eyebrow text-center"
        >
          Track | Trace | Protect
        </motion.p>

        <div className="relative flex flex-1 items-center justify-center py-10">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <motion.div
              data-float
              className={`glass-panel absolute hidden h-[232px] w-[232px] rounded-[28px] p-4 lg:block ${leftCards[0].pos} ${leftCards[0].w}`}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/70 ring-1 ring-[#101820]/10">
                  <Icon name="layers" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold">{leftCards[0].title}</p>
                  <p className="mt-1 text-[0.66rem] text-[#667085]">{leftCards[0].meta}</p>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                {["RFP analysis", "Tender strategy", "Project facilitation"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-[0.7rem] text-[#101820]/70">
                    <span className="h-1 w-1 rounded-full bg-[#078f88]" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              data-float
              style={{ rotate: leftCards[1].rot }}
              className={`glass-panel absolute hidden h-[250px] w-[250px] rounded-[26px] p-4 lg:block ${leftCards[1].pos}`}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/70 ring-1 ring-[#101820]/10">
                  <Icon name="nodes" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold">{leftCards[1].title}</p>
                  <p className="mt-1 text-[0.66rem] text-[#667085]">{leftCards[1].meta}</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="h-1.5 w-12 rounded-full bg-[#078f88]/30" />
                <span className="h-1.5 w-8 rounded-full bg-[#101820]/15" />
                <span className="h-1.5 w-10 rounded-full bg-[#101820]/10" />
              </div>
            </motion.div>

            <motion.div
              data-float
              style={{ rotate: leftCards[2].rot }}
              className={`glass-panel absolute hidden h-[236px] w-[236px] rounded-[26px] p-4 lg:block ${leftCards[2].pos}`}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/70 ring-1 ring-[#101820]/10">
                  <Icon name="printer" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold">{leftCards[2].title}</p>
                  <p className="mt-1 text-[0.66rem] text-[#667085]">{leftCards[2].meta}</p>
                </div>
              </div>
              <div className="mt-6 flex items-end gap-1">
                {[32, 48, 40, 64, 52, 72, 46].map((h, i) => (
                  <span key={i} className="w-2 rounded-full bg-[#078f88]/25" style={{ height: `${h}%` }} />
                ))}
              </div>
            </motion.div>

            <motion.div
              data-float
              style={{ rotate: rightCards[0].rot }}
              className={`glass-panel absolute hidden h-[244px] w-[244px] rounded-[28px] p-4 lg:block ${rightCards[0].pos}`}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/70 ring-1 ring-[#101820]/10">
                  <Icon name="shield" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold">{rightCards[0].title}</p>
                  <p className="mt-1 text-[0.66rem] text-[#667085]">{rightCards[0].meta}</p>
                </div>
              </div>
              <div className="mt-5 space-y-2">
                {["24/7 AI threat monitoring", "Data Loss Prevention", "Identity & Access"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-[0.7rem] text-[#101820]/70">
                    <span className="h-1 w-1 rounded-full bg-[#078f88]" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              data-float
              style={{ rotate: rightCards[1].rot }}
              className={`glass-panel absolute hidden h-[252px] w-[252px] rounded-[26px] p-4 lg:block ${rightCards[1].pos}`}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/70 ring-1 ring-[#101820]/10">
                  <Icon name="camera" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold">{rightCards[1].title}</p>
                  <p className="mt-1 text-[0.66rem] text-[#667085]">{rightCards[1].meta}</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-1.5">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="h-8 rounded-md bg-[#101820]/8 ring-1 ring-[#101820]/10" style={{ opacity: 0.35 + (i % 3) * 0.18 }} />
                ))}
              </div>
            </motion.div>

            <motion.div
              data-float
              style={{ rotate: rightCards[2].rot }}
              className={`glass-panel absolute hidden h-[232px] w-[232px] rounded-[26px] p-4 lg:block ${rightCards[2].pos}`}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/70 ring-1 ring-[#101820]/10">
                  <Icon name="database" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold">{rightCards[2].title}</p>
                  <p className="mt-1 text-[0.66rem] text-[#667085]">{rightCards[2].meta}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="h-1.5 flex-1 rounded-full bg-[#078f88]/20" />
                ))}
              </div>
            </motion.div>

            <motion.div
              data-float
              style={{ rotate: rightExtra.rot }}
              className={`glass-panel absolute hidden h-[240px] w-[240px] rounded-[28px] p-4 lg:block ${rightExtra.pos}`}
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/70 ring-1 ring-[#101820]/10">
                  <Icon name="check" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold">{rightExtra.title}</p>
                  <p className="mt-1 text-[0.66rem] text-[#667085]">{rightExtra.meta}</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[0.66rem] uppercase tracking-[0.16em] text-[#101820]/40">AMC</span>
                <span className="text-[0.66rem] uppercase tracking-[0.16em] text-[#101820]/40">ISO</span>
              </div>
            </motion.div>
          </div>

          <div className="relative z-20 mx-auto max-w-[760px] px-4 text-center">
            <motion.h1
              data-motion-starter
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.2rem,5.4vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
            >
              End-to-End Technology Solutions for{" "}
              <span className="text-[#078f88]">Governments &amp; Enterprises.</span>
            </motion.h1>

            <motion.p
              data-motion-starter
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-6 max-w-[620px] text-[clamp(0.95rem,1.5vw,1.1rem)] leading-relaxed text-[#667085]"
            >
              Cybersecurity, networking, surveillance, secure printing, data and compliance
              solutions for critical public and enterprise infrastructure.
            </motion.p>

            <motion.div
              data-motion-starter
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <a
                href="#solutions"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#101820] px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#0b4f4c] sm:w-auto"
              >
                Explore Solutions
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                href="#track-record"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#101820]/15 bg-white/60 px-7 py-3.5 text-sm font-medium text-[#101820] backdrop-blur-md transition-all duration-300 hover:border-[#078f88]/50 hover:text-[#078f88] sm:w-auto"
              >
                Our Track Record
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          data-motion-starter
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 mx-auto mt-auto w-full max-w-[900px]"
        >
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#101820]/10 bg-white/55 px-6 py-5 backdrop-blur-xl sm:flex-row">
            {[
              { value: "28+", label: "Years of Experience" },
              { value: "₹1,000 Cr", label: "Rollout Capacity" },
              { value: "Vendor-Neutral", label: "Consulting" },
              { value: "NDA-Backed", label: "Confidentiality" },
            ].map((item, i) => (
              <div key={item.label} className="flex items-center gap-5">
                {i > 0 && <span className="hidden h-8 w-px bg-[#101820]/12 sm:block" aria-hidden="true" />}
                <div>
                  <p className="text-base font-semibold tracking-[-0.01em] sm:text-lg">{item.value}</p>
                  <p className="mt-0.5 text-[0.7rem] uppercase tracking-[0.14em] text-[#667085]">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center gap-2">
            <span className="eyebrow !text-[#101820]/40">Scroll to explore</span>
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-base text-[#101820]/50"
              aria-hidden="true"
            >
              ↓
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}