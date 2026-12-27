"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const defense = ["Assess", "Defend", "Detect", "Respond", "Evolve"];
const mps = ["Assess", "Optimize", "Secure", "Manage 95%+ uptime", "Sustain"];

const differentiators = [
  {
    title: "28+ years",
    text: "of experience across public and enterprise infrastructure.",
  },
  {
    title: "Up to ₹1,000 Cr",
    text: "rollout funding capacity. This is capacity to fund rollouts, not completed project value.",
  },
  {
    title: "Vendor-neutral",
    text: "consulting. We advise on requirements and best-fit solutions rather than one vendor.",
  },
  {
    title: "NDA-backed",
    text: "confidentiality for sensitive requirements, bids and site information.",
  },
];

const values = ["Integrity", "Innovation", "Client-Centricity", "Excellence", "Collaboration"];

function StepRow({ label, index, active }: { label: string; index: number; active: boolean }) {
  return (
    <motion.li
      initial={false}
      animate={active ? { opacity: 1, x: 0 } : { opacity: 0.55, x: -8 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-4 py-3"
    >
      <span
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums ${
          active ? "bg-[#078f88] text-white" : "bg-white/70 text-[#101820]/60 ring-1 ring-[#101820]/10"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="text-sm font-medium sm:text-base">{label}</span>
    </motion.li>
  );
}

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [cycle, setCycle] = useState(0);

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

      gsap.to("[data-line]", {
        scaleY: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: "#approach",
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setCycle((c) => (c + 1) % 5), 2400);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section id="approach" ref={sectionRef} className="relative scroll-mt-24 overflow-hidden bg-white py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 surface-grid opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div data-reveal data-motion-starter className="mx-auto max-w-[900px] text-center">
          <p className="eyebrow">Our approach</p>
          <h2 className="section-title mt-4">A Structured Approach to Security and Efficiency.</h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel p-7 sm:p-9" data-reveal>
            <div className="flex items-center justify-between">
              <p className="eyebrow">Security as a Service</p>
              <span className="text-xs uppercase tracking-[0.18em] text-[#667085]">Defense lifecycle</span>
            </div>
            <ul className="mt-6 divide-y divide-[#101820]/8">
              {defense.map((step, i) => (
                <StepRow key={step} label={step} index={i} active={i === cycle % 5} />
              ))}
            </ul>
          </div>

          <div className="glass-panel p-7 sm:p-9" data-reveal>
            <div className="flex items-center justify-between">
              <p className="eyebrow">Managed Print Services</p>
              <span className="text-xs uppercase tracking-[0.18em] text-[#667085]">MPS lifecycle</span>
            </div>
            <ul className="mt-6 divide-y divide-[#101820]/8">
              {mps.map((step, i) => (
                <StepRow key={step} label={step} index={i} active={i === (cycle + 1) % 5} />
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-[#078f88]/8 px-4 py-3 text-sm text-[#101820]/75">
              The Manage stage runs with 95%+ uptime.
            </p>
          </div>
        </div>

        <div data-reveal className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="glass-panel p-7 lg:col-span-2">
            <p className="eyebrow">Why Digital Edge</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              Experience. Integrity. Independence.
            </h3>
            <p className="mt-4 max-w-[700px] text-sm leading-relaxed text-[#667085]">
              We combine long experience with an independent, vendor-neutral view so
              the recommendation fits the requirement, not a product.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {differentiators.map((item) => (
                <div key={item.title} className="rounded-2xl border border-[#101820]/10 bg-white/60 p-5">
                  <p className="text-base font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#667085]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel teal-glow relative flex flex-col items-center justify-center p-8 text-center">
            <p className="eyebrow">Philosophy</p>
            <p className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">SMYLE</p>
            <p className="mt-2 text-lg text-[#101820]/75">Simply Make Your Life Easy.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {values.map((value) => (
                <span key={value} className="rounded-full border border-[#101820]/12 bg-white/60 px-3 py-1.5 text-xs font-medium text-[#101820]/70">
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (reduce || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        const node = el as Element;
        gsap.fromTo(
          node,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 92%", once: true },
          },
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="contact" ref={sectionRef} className="relative scroll-mt-24 overflow-hidden bg-white py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 surface-grid opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-[800px] text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-4">Let&apos;s Build Secure Infrastructure Together.</h2>
          <p className="mx-auto mt-6 max-w-[640px] text-[1.05rem] leading-relaxed text-[#667085]">
            Connect with Digital Edge Technologies to discuss your next technology,
            infrastructure or security project.
          </p>
        </div>

        <div data-reveal className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            className="glass-panel p-7 sm:p-9"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#667085]">Name</span>
                <input required name="name" type="text" placeholder="Your name" className="w-full rounded-xl border border-[#101820]/12 bg-white/70 px-4 py-3 text-sm outline-none focus:border-[#078f88]/60 focus:ring-2 focus:ring-[#078f88]/20" />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#667085]">Email</span>
                <input required name="email" type="email" placeholder="you@organisation.com" className="w-full rounded-xl border border-[#101820]/12 bg-white/70 px-4 py-3 text-sm outline-none focus:border-[#078f88]/60 focus:ring-2 focus:ring-[#078f88]/20" />
              </label>
            </div>
            <label className="mt-4 block text-sm">
              <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#667085]">Project type</span>
              <select name="type" className="w-full rounded-xl border border-[#101820]/12 bg-white/70 px-4 py-3 text-sm outline-none focus:border-[#078f88]/60 focus:ring-2 focus:ring-[#078f88]/20">
                <option>Consultancy</option>
                <option>Networking</option>
                <option>Security printing / MPS</option>
                <option>Security as a Service</option>
                <option>Network security &amp; surveillance</option>
                <option>Data as a Service</option>
                <option>Risk, compliance &amp; AMC</option>
                <option>Something else</option>
              </select>
            </label>
            <label className="mt-4 block text-sm">
              <span className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#667085]">Message</span>
              <textarea required name="message" rows={4} placeholder="Tell us about the requirement" className="w-full resize-y rounded-xl border border-[#101820]/12 bg-white/70 px-4 py-3 text-sm outline-none focus:border-[#078f88]/60 focus:ring-2 focus:ring-[#078f88]/20" />
            </label>
            <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#101820] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#0b4f4c] sm:w-auto">
              Send message
              <span aria-hidden="true">→</span>
            </button>
            <p aria-live="polite" className="mt-3 text-sm text-[#078f88]">
              {sent ? "Thank you. Your message is ready to send to the Digital Edge team." : "This form is a demonstration. Connect with us at sairam@digitaledgeindia.com to send a message."}
            </p>
          </form>

          <div className="flex flex-col gap-4">
            <div className="glass-panel p-7">
              <p className="eyebrow">Head office</p>
              <p className="mt-3 text-lg font-medium">Bangalore, Karnataka, India</p>
              <div className="mt-5 space-y-3 text-sm">
                <a href="tel:+919742270585" className="flex items-center gap-2 text-[#101820]/75 hover:text-[#078f88]">
                  <span aria-hidden="true">☎</span> +91 9742270585
                </a>
                <a href="tel:+918971768796" className="flex items-center gap-2 text-[#101820]/75 hover:text-[#078f88]">
                  <span aria-hidden="true">☎</span> +91 8971768796
                </a>
                <a href="mailto:sairam@digitaledgeindia.com" className="flex items-center gap-2 text-[#101820]/75 hover:text-[#078f88]">
                  <span aria-hidden="true">✉</span> sairam@digitaledgeindia.com
                </a>
              </div>
            </div>
            <div className="glass-panel p-7">
              <p className="eyebrow">Start a project</p>
              <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                Share the requirement, the sites and the timeline. We will come back with a
                scoped approach and a clear next step.
              </p>
              <a href="mailto:sairam@digitaledgeindia.com" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#078f88]">
                Contact CTA — email the team →
              </a>
            </div>
          </div>
        </div>

        <div data-reveal className="mt-16 flex flex-col items-center gap-3 border-t border-[#101820]/10 pt-10 text-center">
          <p className="text-[1.3rem] font-medium tracking-[-0.02em]">
            <span className="text-[#101820]">digital</span>
            <span className="text-[#078f88]">ed</span>
            <span className="text-[#101820]">ge</span>
            <span className="ml-1.5 text-[0.6rem] uppercase tracking-[0.3em] text-[#101820]/60">technologies</span>
          </p>
          <p className="text-xs uppercase tracking-[0.24em] text-[#667085]">Track | Trace | Protect</p>
          <p className="text-xs text-[#667085]">© 2026 Digital Edge Technologies. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}