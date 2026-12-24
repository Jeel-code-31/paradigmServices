"use client";

import { motion } from "framer-motion";
import React from "react";
import { 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Award,
  Globe,
  FileCheck,
  Building,
  Scale,
  Leaf
} from "lucide-react";
import Link from "next/link";

const foodSafetyServices = [
  {
    title: "GMP & Hygienic Design",
    icon: Building,
    desc: "Implementing hygienic engineering from concept planning, cleanroom zoning, drain design, airflow pressurization, clean-in-place (CIP) circuits, and personnel/material flow segregation to eliminate contamination risks."
  },
  {
    title: "GFSI-Recognised Food Safety Systems",
    icon: Award,
    desc: "End-to-end implementation and audit preparation for global GFSI benchmarked standards including FSSC 22000, BRCGS (Food & Packaging), SQF, and IFS."
  },
  {
    title: "US FDA, EU & International Regulatory Compliance",
    icon: Globe,
    desc: "Navigating international trade barriers and market entry requirements, including US FDA FSMA (HARPC), Foreign Supplier Verification Programs (FSVP), EU regulations, and export market specifications."
  },
  {
    title: "FSSAI Compliance",
    icon: Scale,
    desc: "Ensuring end-to-end statutory alignment with Food Safety and Standards Authority of India (FSSAI) regulations, packaging and labelling norms, proprietary food regulations, and licensing."
  },
  {
    title: "Validation & Qualification",
    icon: FileCheck,
    desc: "Designing and executing rigorous IQ/OQ/PQ protocols, thermal process validations, lethality studies, allergen cleaning validations, and critical limit verification."
  },
  {
    title: "Food Defence & Food Fraud Mitigation",
    icon: ShieldCheck,
    desc: "Conducting vulnerability assessments (VACCP) and threat assessments (TACCP) to protect product integrity, supply chain provenance, and site physical security."
  },
  {
    title: "EHS Systems & Sustainability",
    icon: Leaf,
    desc: "Integrating Environmental Management Systems (ISO 14001), Occupational Health & Safety (ISO 45001), social accountability (Sedex/SMETA), and responsible environmental stewardship."
  },
  {
    title: "Audit Readiness & Compliance Management",
    icon: CheckCircle2,
    desc: "Conducting mock audits, non-conformance gap closures, management review handholding, and internal auditor training to ensure first-time-right audit certification."
  }
];

export default function FoodSafetyPage() {
  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HERO */}
        <section className="py-20 md:py-28 text-center max-w-4xl mx-auto space-y-6 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              Service 03 • Food Safety, GMP & Regulatory Excellence
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter font-black">
              Food Safety & <br />
              <span className="text-green-800">GMP Excellence.</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl sm:text-2xl font-bold text-gray-800 leading-snug">
              Building facilities that meet the expectations of regulators, auditors and global customers.
            </p>
            <p className="text-base sm:text-lg text-gray-650 leading-relaxed max-w-3xl mx-auto">
              We help organisations implement internationally recognised food safety, GMP, EHS and sustainability standards—from hygienic design during project planning through regulatory compliance and audit readiness during operations.
            </p>
          </motion.div>
        </section>

        {/* SERVICES GRID */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Our Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Comprehensive Food Safety & GMP Services
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {foodSafetyServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div 
                  key={service.title}
                  className="bg-white p-8 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-14 h-14 bg-[#1A3013]/5 border border-[#1A3013]/20 rounded-2xl flex items-center justify-center text-[#1A3013] mb-6 group-hover:bg-[#1A3013] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-650 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROMISE & CTA */}
        <section className="py-16 text-center">
          <div className="bg-[#1A3013] text-white p-10 md:p-14 rounded-3xl max-w-4xl mx-auto space-y-4">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-black">
              Preparing for a global certification or regulatory audit?
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto">
              Our qualified Lead Auditors and registered QCI/FoSTaC consultants will guide your facility to complete audit readiness.
            </p>
            <div className="pt-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white text-[#1A3013] px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-100 transition-colors shadow-lg"
              >
                <span>Connect With Food Safety Specialists</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
