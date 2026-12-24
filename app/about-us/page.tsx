"use client";

import { motion } from "framer-motion";
import { 
  Cog, Layers, Building2, CheckCircle2, Globe, 
  Briefcase, ShieldCheck, Zap,
  FileText, Scale, ArrowRight, HeartHandshake, Compass, Cpu
} from "lucide-react";
import Link from "next/link";
import Sectors from "@/components/Sectors";

export default function AboutUs() {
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
      detail: "Every recommendation is evaluated not only for technical excellence but also for investment optimisation, lifecycle cost, operational efficiency, maintainability and long-term business value.",
    },
    {
      title: "Independent and Client-Focused",
      icon: ShieldCheck,
      detail: "As an independent consulting and engineering organisation, our recommendations are driven solely by our clients' objectives — ensuring unbiased technical advice, transparent decision-making and uncompromising professional integrity.",
    },
    {
      title: "Execution Beyond Consulting",
      icon: Zap,
      detail: "We don't stop at reports. We partner with our clients through design reviews, procurement support, project management, implementation, commissioning, validation and operational stabilisation to ensure successful project outcomes.",
    },
  ];

  const regulatoryServices = [
    {
      title: "Preventive Compliance",
      icon: ShieldCheck,
      points: [
        "Regulatory compliance reviews",
        "FoSTaC & regulatory training",
        "Gap assessments & preventive compliance programmes",
      ]
    },
    {
      title: "Statutory Compliance",
      icon: FileText,
      points: [
        "Food licence applications, renewals & modifications",
        "Regulatory filings & statutory compliance management",
      ]
    },
    {
      title: "Regulatory Enforcement & Adjudication",
      icon: Scale,
      points: [
        "Technical and legal support during inspections and sampling",
        "Representation before Adjudicating Officers and regulatory authorities",
        "End-to-end support through adjudication proceedings",
      ]
    },
    {
      title: "Litigation Support",
      icon: Briefcase,
      points: [
        "Technical and legal support for food law cases",
        "Representation before appellate authorities and courts through associated legal counsel",
        "Expert technical opinions and documentation for legal proceedings",
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-white text-[#1A3013] font-afaca">
      
      {/* 1. HERO HEADER */}
      <section className="py-20 md:py-28 bg-[#fbfcf9] border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              About Paradigm
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] leading-none tracking-tighter uppercase mb-6 font-black">
              Engineering the Future <br />
              <span className="text-green-800">of Manufacturing.</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mb-8 rounded-full" />
            <div className="max-w-4xl space-y-4 text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
              <p className="font-bold text-[#1A3013] text-xl md:text-2xl">
                Helping organizations design, build, improve and sustain world-class manufacturing facilities.
              </p>
              <p>
                We transform food, beverage, pharmaceutical and process industries — from concept to world-class operations. Paradigm is a multidisciplinary consulting and engineering company helping organizations design, build, improve and sustain high-performance manufacturing facilities.
              </p>
              <p>
                Whether you are developing a new product, planning a greenfield factory, expanding an existing facility, improving operational performance or preparing for global regulatory compliance, Paradigm brings together strategy, engineering, food safety, digital transformation and operational excellence under one roof.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHAT SETS US APART */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 border-b border-black/5">
        <div className="mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
            Why Us
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#1A3013] tracking-tight uppercase leading-none font-black">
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
                className="bg-white p-8 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 bg-[#1A3013]/5 border border-[#1A3013]/20 rounded-2xl flex items-center justify-center text-[#1A3013] mb-6 group-hover:bg-[#1A3013] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">
                    0{i + 1}
                  </span>
                  <h3 className="text-lg font-black text-[#1A3013] uppercase tracking-tight font-black mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-650 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. MULTIDISCIPLINARY PRACTICES OVERVIEW */}
      <section className="py-20 bg-[#f8faf5] border-b border-black/5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              Multidisciplinary Strength
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Five Specialized Practices Under One Roof
            </h2>
            <div className="w-20 h-1.5 bg-[#1A3013] mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-black/10">
              <Compass className="w-8 h-8 text-[#1A3013] mb-4" />
              <h3 className="text-lg font-black text-[#1A3013] uppercase mb-2">1. Strategy & Technical Advisory</h3>
              <p className="text-sm text-gray-650">De-risking investments, feasibility studies, product and process development, and technology sourcing.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-black/10">
              <Building2 className="w-8 h-8 text-[#1A3013] mb-4" />
              <h3 className="text-lg font-black text-[#1A3013] uppercase mb-2">2. Factory Design & EPCM Solutions</h3>
              <p className="text-sm text-gray-650">80+ engineering professionals alongside sister concern Zen Consultech across 11 engineering disciplines from concept to commissioning.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-black/10">
              <ShieldCheck className="w-8 h-8 text-[#1A3013] mb-4" />
              <h3 className="text-lg font-black text-[#1A3013] uppercase mb-2">3. Food Safety, GMP & Regulatory</h3>
              <p className="text-sm text-gray-650">GFSI schemes (FSSC 22000, BRCGS), US FDA, EU, and FSSAI audit readiness and hygienic engineering.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-black/10">
              <Scale className="w-8 h-8 text-[#1A3013] mb-4" />
              <h3 className="text-lg font-black text-[#1A3013] uppercase mb-2">4. Food Regulatory & Legal Advisory</h3>
              <p className="text-sm text-gray-650">Specialised legal advisory via Paradigm Law Associates covering licensing, enforcement, sampling, and litigation support.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-black/10 md:col-span-2 lg:col-span-2">
              <Cpu className="w-8 h-8 text-[#1A3013] mb-4" />
              <h3 className="text-lg font-black text-[#1A3013] uppercase mb-2">5. Operational Excellence & Smart Manufacturing</h3>
              <p className="text-sm text-gray-650">Delivered via Paradigm Excellence Services LLP with resident consultants on-site driving Lean Six Sigma, WCM, 5S, Kaizen, and Industry 4.0 IoT factory integration.</p>
            </div>
          </div>

          <div className="mt-8 text-center sm:text-left">
            <Link
              href="/about-us/team"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3013] hover:underline uppercase tracking-wider"
            >
              <span>Explore Our Team & Engineering Structure</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FOOD REGULATORY & LEGAL ADVISORY - DETAILED */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 border-b border-black/5">
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
            Specialized Legal Arm
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#1A3013] tracking-tight uppercase leading-tight font-black">
            Food Regulatory & Legal Advisory
          </h2>
          <div className="w-20 h-1.5 bg-[#1A3013] mt-4 rounded-full" />
          <p className="mt-4 text-lg text-gray-700 leading-relaxed font-bold">
            End-to-end legal and regulatory support.
          </p>
          <p className="mt-2 text-base text-gray-700 leading-relaxed">
            Beyond technical compliance, Paradigm offers specialised legal and regulatory support for food businesses through our sister concern <strong>Paradigm Law Associates</strong> — enabling clients to effectively manage regulatory inspections, enforcement actions and legal proceedings under food laws.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {regulatoryServices.map((reg, idx) => {
            const Icon = reg.icon;
            return (
              <div 
                key={reg.title}
                className="bg-white p-8 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 bg-[#1A3013]/5 border border-[#1A3013]/20 rounded-2xl flex items-center justify-center text-[#1A3013] mb-6">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">
                    Area 0{idx + 1}
                  </span>
                  <h3 className="text-xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-4">
                    {reg.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {reg.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-650">
                        <CheckCircle2 className="w-4 h-4 text-[#1A3013] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. SECTORS WE SERVE */}
      <Sectors />

      {/* 6. OUR PROMISE */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto bg-[#1A3013] text-white p-10 md:p-16 rounded-[2.5rem] text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto text-white">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono font-bold tracking-[0.3em] uppercase text-[#BAC291]">
            Our Promise
          </span>
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight font-black">
            Every client is unique. Every project presents different challenges.
          </h2>
          <div className="w-16 h-1 bg-[#BAC291] mx-auto rounded-full" />
          <p className="text-lg md:text-2xl font-light text-white/90 leading-relaxed italic max-w-3xl mx-auto">
            &ldquo;Our promise remains the same—to deliver independent advice, practical engineering and measurable outcomes that help our clients build world-class manufacturing businesses with confidence.&rdquo;
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact-us"
              className="w-full sm:w-auto bg-white text-[#1A3013] px-8 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors shadow-lg text-sm"
            >
              Talk to our team
            </Link>
            <Link
              href="/our-service"
              className="w-full sm:w-auto border border-white/30 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-white/10 transition-colors text-sm"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
