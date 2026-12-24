"use client";

import {
  Cog,
  Layers,
  Building2,
  CheckCircle2,
  Globe,
  Briefcase,
  ShieldCheck,
  Zap,
  ArrowRight,
  HeartHandshake
} from "lucide-react";
import Link from "next/link";

const STATS = [
  { label: "Years Experience", value: "20+" },
  { label: "Assignments Delivered", value: "500+" },
  { label: "Engineering Professionals", value: "80+" },
  { label: "Multidisciplinary Practices", value: "5" },
];

const pillars = [
  {
    title: "End-to-End Manufacturing Transformation",
    icon: Cog,
    detail: "From market feasibility and product development to engineering, project execution, regulatory compliance and operational excellence, we support clients throughout the complete manufacturing lifecycle."
  },
  {
    title: "Multidisciplinary Expertise Under One Roof",
    icon: Layers,
    detail: "Our integrated team of engineers, architects, food technologists, GMP specialists, automation professionals, regulatory experts and project managers works collaboratively to deliver comprehensive solutions — not isolated recommendations."
  },
  {
    title: "Deep Industry Experience",
    icon: Building2,
    detail: "With more than two decades of experience, we have successfully supported projects across food processing, ingredients, beverages, dairy, bakery, spices, nutraceuticals, pharmaceuticals, food chemicals, packaging and allied manufacturing sectors."
  },
  {
    title: "Proven Project Delivery",
    icon: CheckCircle2,
    detail: "Having delivered more than 500 consulting and engineering assignments, we understand the technical, commercial and operational challenges of both greenfield developments and brownfield expansions."
  },
  {
    title: "Global Standards. Local Execution.",
    icon: Globe,
    detail: "Our solutions are aligned with internationally recognised standards — FSSAI, GFSI schemes, US FDA requirements, European regulations and global GMP and hygienic engineering practices — while remaining practical and commercially viable for local execution."
  },
  {
    title: "Engineering with a Business Perspective",
    icon: Briefcase,
    detail: "Every recommendation is evaluated not only for technical excellence but also for investment optimisation, lifecycle cost, operational efficiency, maintainability and long-term business value."
  },
  {
    title: "Independent and Client-Focused",
    icon: ShieldCheck,
    detail: "As an independent consulting and engineering organisation, our recommendations are driven solely by our clients' objectives — ensuring unbiased technical advice, transparent decision-making and uncompromising professional integrity."
  },
  {
    title: "Execution Beyond Consulting",
    icon: Zap,
    detail: "We don't stop at reports. We partner with our clients through design reviews, procurement support, project management, implementation, commissioning, validation and operational stabilisation to ensure successful project outcomes."
  }
];

export default function WhyUs() {
  return (
    <main className="min-h-screen bg-white text-[#111111] font-sans">
      {/* 1. TOP STATUS BAR */}
      <div className="w-full py-3 px-6 md:px-12 sticky top-0 z-[60] flex justify-between items-center shadow-sm bg-white/95 backdrop-blur-md border-b border-gray-100">
        <span className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-[0.3em] text-[#111111]">
          The Paradigm Advantage // Why Us
        </span>
        <div className="flex gap-2 items-center">
          <div className="w-2 h-2 rounded-full bg-green-600" />
          <span className="text-[10px] md:text-xs font-bold uppercase text-[#111111]">Global Standards • Local Execution</span>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative py-20 md:py-28 bg-[#fbfcf9] border-b border-black/5 overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div>
            <span className="text-xs font-sans font-bold tracking-[0.25em] text-[#111111] uppercase block mb-3">
              PAGE 09
            </span>
            <h1 className="text-lg sm:text-xl font-bold text-[#111111] leading-none tracking-tighter uppercase mb-8 font-bold">
              The Paradigm <br />
              <span className="text-[#2e7d32]">Advantage.</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mb-8 rounded-full" />
            <div className="max-w-3xl space-y-4 text-lg md:text-xl text-[#333333] leading-relaxed font-medium">
              <p>
                Manufacturing projects today demand far more than individual consultants or isolated engineering disciplines. They require an integrated partner who understands technology, engineering, regulatory requirements, food safety, project execution and operational excellence as one connected system.
              </p>
              <p>
                Paradigm brings together multidisciplinary expertise under one roof, enabling clients to move confidently from concept to commissioning and beyond. Our integrated approach reduces project risk, improves execution efficiency and delivers sustainable business outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. IMPACT STATS */}
      <section className="py-16 bg-white border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center lg:text-left p-6 rounded-2xl bg-[#f8faf5] border border-black/5">
              <h3 className="text-lg sm:text-xl font-bold text-[#111111] mb-2 tracking-tighter leading-none font-bold">
                {stat.value}
              </h3>
              <p className="text-[#444444] font-bold uppercase text-[11px] tracking-[0.2em] leading-normal">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHAT SETS US APART (8 PILLARS) */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 border-b border-black/5">
        <div className="mb-16">
          <span className="text-xs font-sans font-bold tracking-[0.25em] text-[#111111] uppercase block mb-3">
            Core Differentiators
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight uppercase leading-none">
            What Sets Us Apart
          </h2>
          <div className="w-20 h-1.5 bg-[#1A3013] mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="bg-white p-8 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] shadow-sm flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 bg-[#1A3013]/5 border border-[#1A3013]/20 rounded-2xl flex items-center justify-center text-[#111111] mb-6 group-hover:bg-[#1A3013] group-hover:text-white">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-sans font-bold text-gray-400 uppercase tracking-widest block mb-2">
                    Pillar 0{i + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[#111111] uppercase tracking-tight font-bold mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#333333] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. OUR PROMISE */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto bg-[#1A3013] text-white p-10 md:p-16 rounded-[2.5rem] text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto text-white">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <span className="text-xs font-sans font-bold tracking-[0.3em] uppercase text-[#BAC291]">
            Our Commitment
          </span>
          <h2 className="text-base sm:text-lg font-bold uppercase tracking-tight font-bold">
            Every client is unique. Every project presents different challenges.
          </h2>
          <div className="w-16 h-1 bg-[#BAC291] mx-auto rounded-full" />
          <p className="text-lg md:text-2xl font-light text-white/90 leading-relaxed italic max-w-3xl mx-auto">
            &ldquo;Our promise remains the same—to deliver independent advice, practical engineering and measurable outcomes that help our clients build world-class manufacturing businesses with confidence.&rdquo;
          </p>
          <div className="pt-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-white text-[#111111] px-8 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-gray-100 shadow-lg text-sm"
            >
              <span>Talk to our team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
