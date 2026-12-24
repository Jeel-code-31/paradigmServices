"use client";

import { motion } from "framer-motion";
import React from "react";
import { 
  Cpu, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  Target,
  BarChart3,
  Layers,
  Users,
  Repeat
} from "lucide-react";
import Link from "next/link";

const segments = [
  {
    title: "Process Streamlining",
    icon: Repeat,
    tagline: "Foundation & Stabilization",
    desc: "Optimizing line-wise profitability, establishing cost and material controls, and standardizing baseline procedures.",
    points: [
      "Process optimization for line-wise profitability, cost and material controls",
      "Building operational controls for process simplification & standardization",
      "Process management driven by KPI dashboards and measurement systems",
      "Developing and sustaining key Management Information Systems (MIS) for operational efficiency"
    ]
  },
  {
    title: "World Class Manufacturing (WCM)",
    icon: Target,
    tagline: "Culture Transformation & Zero-Defects",
    desc: "Creating an organization-wide culture of continuous improvement, waste elimination, and autonomous maintenance.",
    points: [
      "5S Workplace Organization, visual factory controls & standard work practices",
      "Kaizen events & team-driven rapid problem-solving workshops",
      "Total Productive Maintenance (TPM) to maximize machine uptime and eliminate micro-stoppages",
      "Zero-defect initiatives, root cause analysis (RCA), and error-proofing (Poka-Yoke)"
    ]
  },
  {
    title: "Lean Six Sigma",
    icon: TrendingUp,
    tagline: "Data-Driven Variation & Waste Elimination",
    desc: "Deploying DMAIC methodologies and statistical tools to eliminate process variation and maximize product yields.",
    points: [
      "Value Stream Mapping (VSM) to identify and systematically remove non-value-adding waste (Muda)",
      "Six Sigma DMAIC projects led by certified Black Belts and Green Belts",
      "Yield improvement, raw material loss reduction & recipe batching precision",
      "Statistical Process Control (SPC) for critical quality attributes (CQAs)"
    ]
  }
];

const smartFactorySolutions = [
  {
    title: "Digital Factory & Industry 4.0",
    desc: "Connecting machines, sensors, and enterprise workflows to provide real-time floor visibility.",
    points: [
      "IoT sensor integration for real-time overall equipment effectiveness (OEE) tracking",
      "Automated recipe management and batch tracking to prevent human errors",
      "Cloud-based operational dashboards for live monitoring of energy, steam, and yields",
      "Predictive maintenance alerts and digital machine health telemetry"
    ]
  },
  {
    title: "End-to-End Supply Chain Optimisation",
    desc: "Aligning procurement, inventory management, production scheduling, and distribution logistics.",
    points: [
      "Raw material and packaging stock level optimization (JIT inventory systems)",
      "Production planning and finite capacity scheduling to minimize changeover downtime",
      "Automated Storage & Retrieval Systems (ASRS) and warehouse layout flow",
      "Cold chain logistics tracking, temperature compliance & trace-and-recall systems"
    ]
  }
];

export default function SmartManufacturingPage() {
  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HERO */}
        <section className="py-20 md:py-28 text-center max-w-4xl mx-auto space-y-6 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              PAGE 08 • Operational Excellence & Smart Manufacturing
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter font-black">
              Operational Excellence : <br />
              <span className="text-green-800">Productivity Improvement.</span>
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl sm:text-2xl font-bold text-gray-800 leading-snug">
              Helping factories become safer, leaner and more profitable.
            </p>
            <p className="text-base sm:text-lg text-gray-650 leading-relaxed max-w-3xl mx-auto">
              Operational Excellence (OpEx) focuses on improving the work culture by aligning people to customer requirements to sustain in current competition. This leads to elimination of wastes, improvement of yield, better planning and controls, leading to reduced operational cost, better work culture and customer satisfaction.
            </p>
          </motion.div>
        </section>

        {/* PARADIGM EXCELLENCE SERVICES LLP SISTER CONCERN HIGHLIGHT */}
        <section className="py-12 my-10 bg-[#f8faf5] p-8 md:p-12 rounded-3xl border-2 border-black/10">
          <div className="max-w-4xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-green-900 block">
              Dedicated OpEx Practice & On-Site Handholding
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Delivered Through Paradigm Excellence Services LLP
            </h2>
            <p className="text-base sm:text-lg text-gray-750 leading-relaxed">
              Our operational excellence practice is delivered through our sister concern, <strong>Paradigm Excellence Services LLP</strong>, a dedicated team of lean, quality and digital manufacturing specialists.
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              We go beyond recommendations by working alongside clients to implement practical improvements, develop organisational capabilities and create a culture of continuous improvement that delivers measurable, long-term business results. We also <strong>deploy resident consultants at client sites for extended durations</strong>, enabling close collaboration with plant teams to drive operational excellence, build internal capabilities and ensure successful implementation of improvement initiatives.
            </p>
          </div>
        </section>

        {/* 3 SEGMENTS OF GLOBAL IMPROVEMENT TOOLS */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Structured Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Three Segments of Global Improvement Tools
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
            <p className="mt-4 text-base text-gray-650 max-w-3xl">
              Based on the needs and maturity of the client organization, we categorize global improvement tools into three progressive stages:
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {segments.map((seg, idx) => {
              const Icon = seg.icon;
              return (
                <div 
                  key={seg.title}
                  className="bg-white p-8 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-14 h-14 bg-[#1A3013]/5 border border-[#1A3013]/20 rounded-2xl flex items-center justify-center text-[#1A3013] mb-6 group-hover:bg-[#1A3013] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">
                      Segment 0{idx + 1}
                    </span>
                    <h3 className="text-2xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-1">
                      {seg.title}
                    </h3>
                    <p className="text-xs font-bold text-green-900 uppercase tracking-wider mb-4">
                      {seg.tagline}
                    </p>
                    <p className="text-sm text-gray-650 leading-relaxed mb-6">
                      {seg.desc}
                    </p>

                    <div className="pt-4 border-t border-gray-100">
                      <ul className="space-y-2.5">
                        {seg.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-xs text-gray-700">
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

        {/* SMART FACTORY & SUPPLY CHAIN */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Industry 4.0 Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Smart Factory & Supply Chain Optimisation
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {smartFactorySolutions.map((sol, idx) => (
              <div 
                key={sol.title}
                className="bg-[#fbfcf9] p-8 md:p-10 rounded-3xl border border-black/10 hover:border-[#1A3013] transition-all"
              >
                <span className="text-xs font-mono font-bold text-gray-400 block mb-2">
                  System 0{idx + 1}
                </span>
                <h3 className="text-2xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-3">
                  {sol.title}
                </h3>
                <p className="text-sm text-gray-650 leading-relaxed mb-6">
                  {sol.desc}
                </p>
                <ul className="space-y-2.5">
                  {sol.points.map((pt, pIdx) => (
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
              Ready to transform your manufacturing operations?
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto">
              Our Lean specialists and Six Sigma Black Belts are ready to deploy at your facility to drive measurable yield improvement and waste reduction.
            </p>
            <div className="pt-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white text-[#1A3013] px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-100 transition-colors shadow-lg"
              >
                <span>Talk to our team →</span>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
