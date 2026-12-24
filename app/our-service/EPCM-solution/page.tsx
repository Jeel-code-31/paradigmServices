"use client";

import { motion } from "framer-motion";
import React from "react";
import { 
  Building2, 
  Cog, 
  Wind, 
  Cpu, 
  Construction, 
  Flame, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  ClipboardCheck,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";

const disciplines = [
  {
    title: "Food and Chemical Engineering",
    icon: Cog,
    desc: "Process engineering, mass & energy balance, process flow diagrams (PFDs), P&IDs, equipment sizing, and sanitary hygienic design."
  },
  {
    title: "Civil / Structural / Architectural Engineering",
    icon: Building2,
    desc: "Master layout planning, industrial architecture, cleanroom zoning, structural steel/RCC design, and civil construction drawings."
  },
  {
    title: "Mechanical / Piping Engineering",
    icon: Construction,
    desc: "Process piping, utility piping, material transfer chutes, hygienic pump sizing, and equipment layout optimization."
  },
  {
    title: "HVAC Engineering",
    icon: Wind,
    desc: "Cleanroom HVAC design, relative humidity (RH) control in packaging zones, 2-stage evaporative cooling, and VAM waste-heat chiller systems."
  },
  {
    title: "Automation / Instrumentation Engineering",
    icon: Cpu,
    desc: "Recipe automation, SCADA networks, PLC architecture, field instrumentation loops, and automated storage & retrieval systems (ASRS)."
  },
  {
    title: "Electrical Engineering",
    icon: Zap,
    desc: "Substation sizing, HT/LT panels, 100% DG backup synchronization, motor control centres (MCC), and energy-efficient power distribution."
  },
  {
    title: "Fire & Safety Systems",
    icon: Flame,
    desc: "Hydrant networks, automatic sprinkler systems, smoke detection, hazardous zone classification, and local fire regulatory compliance."
  }
];

const projectManagementServices = [
  {
    title: "Overall Supervision",
    points: [
      "Project scheduling, milestone tracking & CPM/PERT monitoring",
      "Coordination across multidisciplinary engineering vendors",
      "Cost monitoring, budget control & variation management",
      "Quality assurance audits and safety inspections at site"
    ]
  },
  {
    title: "Construction Management Services",
    points: [
      "On-site technical supervision of civil, structural, and MEP contractors",
      "Constructability reviews, clash detection & drawing release management",
      "Contractor labor force verification, tooling checks & progress reporting",
      "Contractor billing verification, measurement checks & certification"
    ]
  },
  {
    title: "Procurement & Inspection Services",
    points: [
      "Enquiry preparation to tender issuance and vendor pre-qualification",
      "Commercial & technical bid evaluation and order placement assistance",
      "Stage-wise inspection at equipment manufacturers' works (FAT)",
      "Pre-dispatch clearance and shipping/site delivery coordination"
    ]
  },
  {
    title: "Commissioning Support",
    points: [
      "No-load runs, dry testing & cold commissioning of all machinery",
      "Hot commissioning with raw materials & recipe validation",
      "Utility integration testing (steam, power, chilled water, compressed air)",
      "Performance guarantee tests, handover documentation & SOP delivery"
    ]
  }
];

export default function EPCMSolutions() {
  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HERO */}
        <section className="py-20 md:py-28 text-center max-w-4xl mx-auto space-y-6 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              PAGE 07 • Factory Design & EPCM Solutions
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter font-black">
              Engineering Design & <br />
              <span className="text-green-800">EPCM Solutions.</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl sm:text-2xl font-bold text-gray-800 leading-snug">
              Designing and delivering future-ready manufacturing facilities.
            </p>
            <p className="text-base sm:text-lg text-gray-650 leading-relaxed max-w-3xl mx-auto">
              We provide end-to-end EPCM (Engineering, Procurement & Construction Management) services for greenfield, brownfield and expansion projects. Our multidisciplinary teams take facilities from concept to commissioning—delivering projects on time, within budget and to global engineering, quality and safety standards.
            </p>
          </motion.div>
        </section>

        {/* ZEN SISTER CONCERN HIGHLIGHT */}
        <section className="py-12 my-10 bg-[#f8faf5] p-8 md:p-12 rounded-3xl border-2 border-black/10">
          <div className="max-w-4xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-green-900 block">
              Integrated Engineering Centre
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Engineering Excellence in Partnership with Zen Consultech Pvt. Ltd. (Zen Group)
            </h2>
            <p className="text-base sm:text-lg text-gray-750 leading-relaxed">
              Our engineering capabilities are further strengthened through our sister concern, <strong>Zen Consultech Pvt. Ltd. (Zen Group)</strong>, which extends our in-house team with experienced architects and engineering professionals. Together, we deliver fully integrated multidisciplinary engineering—from architecture and civil-structural design through MEP, HVAC and fire safety—providing coordinated engineering, faster execution and a single point of responsibility across greenfield developments, brownfield expansions and manufacturing modernisation projects.
            </p>
            <p className="text-sm font-semibold text-[#1A3013]">
              80+ In-house multidisciplinary engineering professionals working in close coordination for minimum turnaround time.
            </p>
          </div>
        </section>

        {/* 7 ENGINEERING DISCIPLINES */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              In-House Multidisciplinary Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Engineering Design Sub-Disciplines
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
            <p className="mt-4 text-base text-gray-650 max-w-3xl">
              All the following required engineering disciplines are in-house with us, thus working in close coordination resulting in minimum time:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {disciplines.map((d, idx) => {
              const Icon = d.icon;
              return (
                <div 
                  key={d.title}
                  className="bg-white p-8 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#1A3013]/5 border border-[#1A3013]/20 flex items-center justify-center text-[#1A3013] mb-5 group-hover:bg-[#1A3013] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">
                      Discipline 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-3">
                      {d.title}
                    </h3>
                    <p className="text-sm text-gray-650 leading-relaxed">
                      {d.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECT MANAGEMENT & PROCUREMENT */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Turnkey & PMC Oversight
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Project Management & Inspection Services
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {projectManagementServices.map((pm, idx) => (
              <div 
                key={pm.title}
                className="bg-[#fbfcf9] p-8 rounded-3xl border border-black/10 hover:border-[#1A3013] transition-all"
              >
                <span className="text-xs font-mono font-bold text-gray-400 block mb-2">
                  Service Area 0{idx + 1}
                </span>
                <h3 className="text-xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-4">
                  {pm.title}
                </h3>
                <ul className="space-y-2.5">
                  {pm.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-[#1A3013] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 text-center">
          <div className="bg-[#1A3013] text-white p-10 md:p-14 rounded-3xl max-w-4xl mx-auto space-y-4">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-black">
              Planning a greenfield factory or brownfield expansion?
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto">
              Our multidisciplinary engineering teams are ready to take your project from layout concept to successful commercial commissioning.
            </p>
            <div className="pt-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white text-[#1A3013] px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-100 transition-colors shadow-lg"
              >
                <span>Consult Our Engineering Directors</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
