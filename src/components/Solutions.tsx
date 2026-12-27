"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Service = {
  index: string;
  name: string;
  short: string;
  detail: string;
  lifecycle: string[];
  icon: "layers" | "nodes" | "printer" | "shield" | "camera" | "database" | "check";
  accent: string;
};

const services: Service[] = [
  {
    index: "01",
    name: "Consultancy Services",
    short: "Strategic advisory, RFP analysis, tender-winning strategies and end-to-end project facilitation.",
    detail: "We bridge OEMs, solution providers and clients, from bid readiness to project facilitation.",
    lifecycle: ["RFP analysis", "Tender strategy", "Project facilitation"],
    icon: "layers",
    accent: "bg-[#078f88]/10",
  },
  {
    index: "02",
    name: "Networking Solutions",
    short: "Enterprise networking infrastructure covering switches, routers, wireless solutions, firewalls, structured cabling, patch panels and racks.",
    detail: "Active and passive infrastructure for LAN, WAN and SD-WAN. Managed, unmanaged and PoE switches plus monitoring.",
    lifecycle: ["Active", "Passive", "LAN · WAN · SD-WAN"],
    icon: "nodes",
    accent: "bg-[#078f88]/10",
  },
  {
    index: "03",
    name: "Security Printing & Managed Print Services",
    short: "Confidential question papers, tamper-proof answer booklets, OMR sheets, holograms, UV/microtext features and barcode/RFID/QR labels.",
    detail: "MPS lifecycle: Assess → Optimize → Secure → Manage → Sustain, with 95%+ uptime in the Manage stage.",
    lifecycle: ["Assess", "Optimize", "Secure", "Manage 95%+ uptime", "Sustain"],
    icon: "printer",
    accent: "bg-[#0b6f69]/10",
  },
  {
    index: "04",
    name: "Security as a Service",
    short: "Cloud-native security, 24/7 AI threat monitoring, Data Loss Prevention, Identity & Access Management, encryption and compliance capabilities.",
    detail: "Defense lifecycle: Assess → Defend → Detect → Respond → Evolve. GDPR, HIPAA and ISO 27001 are compliance capabilities.",
    lifecycle: ["Assess", "Defend", "Detect", "Respond", "Evolve"],
    icon: "shield",
    accent: "bg-[#078f88]/10",
  },
  {
    index: "05",
    name: "Network Security & Surveillance",
    short: "HD CCTV, NVR/VMS/CMS control rooms, AI video analytics, biometric/RFID access control, perimeter sensors, emergency alerts and cloud archiving.",
    detail: "AI video analytics include facial recognition, license plate reading and intrusion alerts. Deployed with OEMs certified under Make in India and BIS standards.",
    lifecycle: ["HD CCTV", "AI analytics", "Access control", "Cloud archiving"],
    icon: "camera",
    accent: "bg-[#0b6f69]/10",
  },
  {
    index: "06",
    name: "Data as a Service",
    short: "Cloud-native data platforms, AI metadata tagging, real-time access, IoT/API integration, custom workflows and KPI dashboards.",
    detail: "Role-based compliance controls on top of the data platform. Built for real-time operational decisions.",
    lifecycle: ["Cloud native", "AI tagging", "Real-time access", "KPI dashboards"],
    icon: "database",
    accent: "bg-[#078f88]/10",
  },
  {
    index: "07",
    name: "Risk, Compliance & AMC",
    short: "Regulatory risk mitigation, ISO-driven quality controls, audit-ready workflows, network maintenance and uptime management.",
    detail: "Annual Maintenance Contracts cover end-to-end network maintenance, troubleshooting and uptime management.",
    lifecycle: ["Risk mitigation", "ISO controls", "Audit-ready workflows", "AMC & uptime"],
    icon: "check",
    accent: "bg-[#0b6f69]/10",
  },
];

function Icon({ name }: { name: Service["icon"] }) {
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-[#078f88]" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      data-motion-starter
      initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(10px)" }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 1, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group glass-panel relative flex flex-col gap-4 p-6 sm:p-7"
      style={{ rotate: index % 2 === 0 ? "-1.2deg" : "1.2deg" }}
      whileHover={reduce ? undefined : { y: -6, scale: 1.015, rotate: 0 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className={`grid h-12 w-12 place-items-center rounded-2xl ${service.accent} ring-1 ring-[#101820]/8`}>
          <Icon name={service.icon} />
        </div>
        <span className="text-xs font-medium tabular-nums text-[#101820]/35">{service.index}</span>
      </div>
      <h3 className="text-lg font-semibold tracking-[-0.02em] sm:text-xl">{service.name}</h3>
      <p className="text-sm leading-relaxed text-[#667085]">{service.detail}</p>
      <ul className="mt-auto space-y-2 border-t border-[#101820]/8 pt-4">
        {service.lifecycle.map((step) => (
          <li key={step} className="flex items-center gap-2 text-[0.78rem] text-[#101820]/70">
            <span className="h-1 w-1 rounded-full bg-[#078f88]/80" aria-hidden="true" />
            {step}
          </li>
        ))}
      </ul>
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/70 via-transparent to-[#078f88]/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />
      <span className="sr-only">{service.short}</span>
    </motion.article>
  );
}

export function Solutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        const node = el as Element;
        gsap.fromTo(
          node,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: node,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.to("[data-liquid]" as unknown as gsap.TweenTarget, {
        scaleY: 1.06,
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: "#solutions",
          start: "top 85%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-white py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 surface-grid opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div data-liquid className="mx-auto max-w-[900px] text-center">
          <p className="eyebrow">Solutions</p>
          <h2 className="section-title mt-4">
            Technology Solutions. Built Around Your Needs.
          </h2>
          <p className="mx-auto mt-6 max-w-[680px] text-[1.05rem] leading-relaxed text-[#667085]">
            From strategic consultancy to cybersecurity, networking and digital
            infrastructure, Digital Edge delivers integrated technology solutions
            for complex operational environments.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.name} service={service} index={i} />
          ))}
        </div>

        <div data-reveal data-motion-starter className="mt-14 flex items-center gap-3 rounded-2xl border border-[#101820]/10 bg-white/60 px-6 py-5 backdrop-blur-xl">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#101820] text-white" aria-hidden="true">
            ↗
          </span>
          <p className="text-sm leading-relaxed text-[#101820]/70">
            <strong className="font-semibold text-[#101820]">Seven services, one delivery model.</strong>{" "}
            Advisory, infrastructure, security, printing, surveillance, data and
            maintenance are planned together so every layer supports the others.
          </p>
        </div>
      </div>
    </section>
  );
}