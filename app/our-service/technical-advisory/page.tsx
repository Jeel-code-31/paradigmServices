"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";
import { 
  Compass, 
  TrendingUp, 
  GraduationCap, 
  FileText, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Layers,
  Cpu
} from "lucide-react";
import Link from "next/link";

interface CoreService {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  highlights: string[];
}

const coreServices: CoreService[] = [
  {
    id: "feasibility",
    title: "Market & Investment Feasibility Studies",
    subtitle: "Data-driven commercial & technical de-risking",
    desc: "We provide comprehensive project feasibility studies and detailed technical project reports (TPR/DPR) across diverse manufacturing and food processing sectors before committing capital expenditure.",
    highlights: [
      "Market demand, opportunity assessment & commercial viability",
      "Capital expenditure (CAPEX) & operational expenditure (OPEX) modeling",
      "Techno-economic viability studies and risk mitigation frameworks",
      "Location assessment, resource availability & regulatory baseline"
    ]
  },
  {
    id: "product-process",
    title: "Product & Process Development",
    subtitle: "Idea to scalable product commercialisation",
    desc: "End-to-end technical support in turning product concepts into high-volume, commercially scalable, and sensory-approved market realities.",
    highlights: [
      "Product formulation, recipe standardization & shelf-life extension",
      "Ingredient interactions, thermal processing & preservation techniques",
      "Packaging material selection, barrier property evaluation & stability testing",
      "Pilot-scale trials, scale-up protocols & commercial recipe transfer"
    ]
  },
  {
    id: "tech-sourcing",
    title: "Manufacturing Technology Selection & Global Sourcing",
    subtitle: "Benchmarking global equipment & automated processing lines",
    desc: "Independent technical evaluation and global vendor sourcing to identify the right processing technology, packaging machinery, and utility infrastructure.",
    highlights: [
      "Global technology scouting, equipment vendor comparison & evaluation",
      "Process automation for traditional products to achieve high volumes and hygiene",
      "Preparation of equipment data sheets, technical specifications & tender documents",
      "Vendor inspection, Factory Acceptance Testing (FAT) & procurement advisory"
    ]
  },
  {
    id: "capacity-location",
    title: "Capacity Planning & Plant Location Studies",
    subtitle: "Strategic scaling & optimal plant siting",
    desc: "Rigorous planning to optimize factory footprint, production capacity sizing, future expansion modularity, and geographic plant location logistics.",
    highlights: [
      "Throughput sizing, line balancing & OEE projections",
      "Multi-scenario capacity planning for peak season variations",
      "Logistics, raw material access, power/water connectivity & labor availability",
      "Expansion modularity & master planning"
    ]
  },
  {
    id: "due-diligence",
    title: "Technical Due Diligence",
    subtitle: "Objective technical assessments for promoters & investors",
    desc: "Comprehensive technical audits and due diligence for private equity investors, acquiring entities, and promoters evaluating mergers, acquisitions, or plant modernisation.",
    highlights: [
      "Plant infrastructure, utility integrity & machinery condition assessment",
      "Process safety, regulatory compliance & environmental audit review",
      "Operational efficiency, bottleneck identification & debottlenecking advisory",
      "Estimation of required capital expenditure for modernisation and compliance"
    ]
  }
];

const subPages = [
  {
    title: "System Implementation",
    desc: "Hands-on guidance and laying systems & procedures for prevailing Quality, Food Safety, and EHS international standards."
  },
  {
    title: "Gap Assessment",
    desc: "Rigorous audit of existing operations against international benchmarks to identify technical, infrastructural, and procedural deficits."
  },
  {
    title: "Training Support",
    desc: "Competence development and customized training on GMP, GHP, HACCP, and international food safety codes for core team and operational staff."
  },
  {
    title: "Documentation & Implementation Support",
    desc: "Drafting SOPs, manuals, system procedures, validation protocols, cleaning validations, and critical limit monitoring documentation."
  },
  {
    title: "Internal Audit for Compliance Checks",
    desc: "Independent internal audits, mock inspections, and surveillance routines to ensure continuous compliance and gap closure."
  },
  {
    title: "Certification Support for Food Safety Standards",
    desc: "Complete handholding through final audit closure for GFSI benchmarks, BRCGS, FSSC 22000, ISO standards, and customer codes."
  }
];

const recognizedStandards = [
  "HACCP & ISO 22000",
  "BRCGS Food Safety & Packaging",
  "FSSC 22000 & IFS",
  "SQF (Food Mfg, Packaging & Storage)",
  "GMP+, FAMI-QS & Animal Feed Codes",
  "EHS – EMS (ISO 14001) & OHSAS (ISO 45001)",
  "Social Accountability & Sedex (SMETA)",
  "Global Retailer COPs: PepsiCo, Coke, Kellogg's (KSQR), Tesco (TFMS), Unilever (URSA), Asda, Loblaws, M&S, Trader Joe's"
];

export default function TechnicalAdvisory() {
  const [selectedService, setSelectedService] = useState<CoreService | null>(null);

  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HERO */}
        <section className="py-20 md:py-28 text-center max-w-4xl mx-auto space-y-6 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              PAGE 05 • Strategy & Technical Advisory
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter font-black">
              Technical Advisory : <br />
              <span className="text-green-800">Idea to Product.</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl sm:text-2xl font-bold text-gray-800 leading-snug">
              Helping businesses make the right investment decisions before spending the first rupee.
            </p>
            <p className="text-base sm:text-lg text-gray-650 leading-relaxed max-w-3xl mx-auto">
              We help organisations de-risk manufacturing investments through rigorous, data-driven technical and commercial advisory. From evaluating opportunities to selecting the right technologies, we ensure every project begins with a sound strategic and engineering foundation.
            </p>
          </motion.div>
        </section>

        {/* 5 CORE ADVISORY AREAS */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Strategic Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Our Advisory Capabilities
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="space-y-6">
            {coreServices.map((service, idx) => (
              <div 
                key={service.id}
                className="bg-white rounded-3xl border-2 border-black/10 hover:border-[#1A3013] p-8 md:p-10 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div className="flex flex-col lg:flex-row justify-between gap-6">
                  <div className="lg:w-1/2 space-y-3">
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block">
                      Area 0{idx + 1}
                    </span>
                    <h3 className="text-2xl font-black text-[#1A3013] uppercase tracking-tight font-black">
                      {service.title}
                    </h3>
                    <p className="text-sm font-bold text-green-900 uppercase tracking-wide">
                      {service.subtitle}
                    </p>
                    <p className="text-base text-gray-700 leading-relaxed pt-1">
                      {service.desc}
                    </p>
                  </div>

                  <div className="lg:w-1/2 bg-[#f8faf5] p-6 rounded-2xl border border-black/5">
                    <h4 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                      Scope of Advisory:
                    </h4>
                    <ul className="space-y-2">
                      {service.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#1A3013] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SUB-PAGES / IMPLEMENTATION STAGES */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Implementation Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Sub-Pages & Specialized Execution Steps
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subPages.map((sub, idx) => (
              <div 
                key={sub.title}
                className="bg-[#fbfcf9] p-6 rounded-2xl border border-black/10 hover:border-black transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-gray-400 block mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-black text-[#1A3013] uppercase tracking-tight font-black mb-2">
                    {sub.title}
                  </h3>
                  <p className="text-sm text-gray-650 leading-relaxed">
                    {sub.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GLOBAL STANDARDS & RETAILER COPS */}
        <section className="py-20">
          <div className="bg-[#1A3013] text-white p-8 md:p-12 rounded-3xl">
            <span className="text-xs font-mono font-bold tracking-[0.3em] uppercase text-[#BAC291] block mb-2">
              Compliance Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight font-black mb-4">
              GFSI, Food Safety & Customer COPs Supported
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-3xl mb-8">
              We align facility designs, processes, and operating documentation to meet the demanding requirements of global audit schemes and multinational retailer codes of practice:
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recognizedStandards.map((std, i) => (
                <div key={i} className="bg-white/10 p-4 rounded-xl border border-white/10 text-xs sm:text-sm font-semibold text-white/90">
                  {std}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-center sm:text-left">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white text-[#1A3013] px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-100 transition-colors"
              >
                <span>Discuss Your Project Feasibility</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
