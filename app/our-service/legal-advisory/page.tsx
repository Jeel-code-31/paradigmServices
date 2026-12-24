"use client";

import { motion } from "framer-motion";
import React from "react";
import { 
  Scale, 
  ShieldCheck, 
  FileText, 
  Gavel, 
  CheckCircle2, 
  ArrowRight,
  Landmark,
  GraduationCap
} from "lucide-react";
import Link from "next/link";

const legalPillars = [
  {
    title: "Preventive Compliance",
    tagline: "Proactive Risk Mitigation & Training",
    icon: ShieldCheck,
    desc: "We help food business operators identify compliance vulnerabilities before regulatory scrutiny arises, establishing proactive governance systems.",
    points: [
      "Regulatory compliance reviews across products, recipes and formulations",
      "FoSTaC & customized regulatory training for management and plant teams",
      "Gap assessments against prevailing food safety regulations and statutory codes",
      "Preventive compliance programmes designed to preempt regulatory liabilities"
    ]
  },
  {
    title: "Statutory Compliance",
    tagline: "Licensing & Statutory Maintenance",
    icon: FileText,
    desc: "Complete management of regulatory permits, registrations, and mandatory submissions required under food legislation.",
    points: [
      "Food licence applications, renewals & modifications (Central & State FSSAI)",
      "Regulatory filings, annual returns & statutory compliance management",
      "Label review and packaging claims validation under legal metrology & food laws",
      "Product approvals, proprietary food categorisation and notification support"
    ]
  },
  {
    title: "Regulatory Enforcement & Adjudication",
    tagline: "On-Ground Inspection & Adjudication Defense",
    icon: Scale,
    desc: "Rigorous technical and legal representation during enforcement actions initiated by regulatory bodies.",
    points: [
      "Technical and legal support during regulatory inspections, audits, and formal sampling",
      "Assistance in counter-testing, reference laboratory appeals, and sample verification",
      "Representation before Adjudicating Officers and regulatory authorities",
      "End-to-end procedural support throughout adjudication proceedings"
    ]
  },
  {
    title: "Litigation Support",
    tagline: "Appellate Representation & Expert Opinions",
    icon: Gavel,
    desc: "Bridging scientific food technology and courtroom legal defense through integrated technical-legal advocacy.",
    points: [
      "Technical and legal support for contentious food law cases and dispute resolution",
      "Representation before appellate authorities, tribunals and courts through associated legal counsel",
      "Expert technical opinions, scientific affidavits and documentation for legal proceedings",
      "Cross-examination support on food chemistry, microbiology, and forensic sampling procedures"
    ]
  }
];

export default function LegalAdvisoryPage() {
  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HERO */}
        <section className="py-20 md:py-28 text-center max-w-4xl mx-auto space-y-6 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              Service 04 • Food Regulatory & Legal Advisory
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter font-black">
              Food Regulatory & <br />
              <span className="text-green-800">Legal Advisory.</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl sm:text-2xl font-bold text-gray-800 leading-snug">
              Comprehensive legal and regulatory support for the food industry.
            </p>
            <p className="text-base sm:text-lg text-gray-650 leading-relaxed max-w-3xl mx-auto">
              Beyond technical compliance, we provide specialised legal and regulatory advisory through our sister concern, <strong>Paradigm Law Associates</strong>. We assist clients in navigating regulatory requirements, inspections, enforcement actions and legal proceedings under food laws, ensuring practical and effective compliance support.
            </p>
          </motion.div>
        </section>

        {/* PARADIGM LAW ASSOCIATES SISTER CONCERN HIGHLIGHT */}
        <section className="py-12 my-10 bg-[#f8faf5] p-8 md:p-12 rounded-3xl border-2 border-black/10">
          <div className="max-w-4xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-green-900 block">
              Dedicated Legal Practice
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Paradigm Law Associates
            </h2>
            <p className="text-base sm:text-lg text-gray-750 leading-relaxed">
              Food laws today require more than traditional legal advocacy—they require an in-depth understanding of food technology, laboratory analytics, microbiology, and manufacturing processes. Through Paradigm Law Associates, led by seasoned technical and legal professionals, we bridge scientific rigor with legal acumen to safeguard your business.
            </p>
          </div>
        </section>

        {/* 4 CORE LEGAL AREAS */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Practice Areas
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              End-to-End Legal and Regulatory Support
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {legalPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={pillar.title}
                  className="bg-white p-8 md:p-10 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-14 h-14 bg-[#1A3013]/5 border border-[#1A3013]/20 rounded-2xl flex items-center justify-center text-[#1A3013] mb-6 group-hover:bg-[#1A3013] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">
                      Area 0{idx + 1}
                    </span>
                    <h3 className="text-2xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-bold text-green-900 uppercase tracking-wider mb-4">
                      {pillar.tagline}
                    </p>
                    <p className="text-sm text-gray-650 leading-relaxed mb-6">
                      {pillar.desc}
                    </p>

                    <div className="pt-4 border-t border-gray-100">
                      <ul className="space-y-2.5">
                        {pillar.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-[#1A3013] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 text-center">
          <div className="bg-[#1A3013] text-white p-10 md:p-14 rounded-3xl max-w-4xl mx-auto space-y-4">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-black">
              Need immediate regulatory representation or compliance reviews?
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto">
              Our specialized legal and regulatory team provides confidential, technically robust counsel for food businesses across India.
            </p>
            <div className="pt-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white text-[#1A3013] px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-100 transition-colors shadow-lg"
              >
                <span>Consult Paradigm Law Associates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
