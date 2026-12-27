"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    value: 32,
    suffix: "%",
    label: "reduction in print expenses",
    context: "Across 1,200 bank branches",
  },
  {
    value: 40,
    suffix: "%",
    label: "reduction in university paper waste",
    context: "University printing programme",
  },
  {
    value: 28,
    suffix: "%",
    label: "reduction in enterprise print costs",
    context: "With 98% uptime",
  },
  {
    value: 25,
    suffix: "%+",
    label: "reduction in PSU operational print costs",
    context: "Through MPS advisory",
  },
];

function MetricCard({ metric, index }: { metric: (typeof metrics)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !inView || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current as Element,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out" as string,
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [inView, reduce]);

  const displayValue = reduce ? metric.value : metric.value;

  return (
    <motion.div
      ref={ref}
      data-motion-starter
      initial={false}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel relative overflow-hidden p-7"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#078f88]/10 blur-2xl" aria-hidden="true" />
      <div className="relative" data-motion-starter>
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-semibold tracking-[-0.04em] tabular-nums sm:text-6xl">
            {displayValue}
            <span className="text-2xl text-[#078f88]">{metric.suffix}</span>
          </span>
        </div>
        <p className="mt-4 text-sm font-medium leading-snug text-[#101820]/80">{metric.label}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#667085]">{metric.context}</p>
        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-[#101820]/10">
          <motion.div
            className="h-full rounded-full bg-[#078f88]"
            initial={{ width: 0 }}
            whileInView={{ width: `${Math.min(100, metric.value + 8)}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.2, ease: "power3.out" as never }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function TrackRecord() {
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
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="track-record" ref={sectionRef} className="relative scroll-mt-24 overflow-hidden bg-white py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 surface-grid opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-[900px] text-center">
          <p className="eyebrow">Track record</p>
          <h2 className="section-title mt-4">Results That Speak for Themselves.</h2>
          <p className="mx-auto mt-6 max-w-[680px] text-[1.05rem] leading-relaxed text-[#667085]">
            Every figure below retains its own context and scale.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.label} metric={metric} index={i} />
          ))}
        </div>

        <div data-reveal className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="glass-panel p-7">
            <p className="text-sm font-semibold">Multi-crore CCTV surveillance deployments</p>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              Delivered for Karnataka courts and law enforcement.
            </p>
          </div>
          <div className="glass-panel p-7">
            <p className="text-sm font-semibold">Security Operations Centers</p>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              Deployed for high-security government sites.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}