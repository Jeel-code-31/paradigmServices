"use client";

import { motion } from "framer-motion";
import { Compass, Building2, ShieldCheck, Scale, Cpu, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface ServiceHubItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  desc: string;
  sisterConcern?: string;
  icon: React.ReactNode;
  href: string;
  tag: string;
  capabilities: string[];
}

const servicesList: ServiceHubItem[] = [
  {
    id: "strategy-technical",
    number: "01",
    title: "Strategy & Technical Advisory",
    tagline: "Helping businesses make the right investment decisions before spending the first rupee.",
    desc: "We help organisations de-risk manufacturing investments through rigorous, data-driven technical and commercial advisory. From evaluating opportunities to selecting the right technologies, we ensure every project begins with a sound strategic and engineering foundation.",
    icon: <Compass className="w-10 h-10" />,
    href: "/our-service/technical&stratergy",
    tag: "Strategy & Feasibility",
    capabilities: [
      "Market & investment feasibility studies",
      "Product & process development",
      "Manufacturing technology selection & global technology sourcing",
      "Capacity planning & plant location studies",
      "Technical due diligence"
    ]
  },
  {
    id: "epcm-solutions",
    number: "02",
    title: "Factory Design & EPCM Solutions",
    tagline: "Designing and delivering future-ready manufacturing facilities.",
    desc: "We provide end-to-end EPCM (Engineering, Procurement & Construction Management) services for greenfield, brownfield and expansion projects. Our multidisciplinary teams take facilities from concept to commissioning—delivering projects on time, within budget and to global engineering, quality and safety standards.",
    sisterConcern: "Our engineering capabilities are further strengthened through our sister concern, Zen Consultech Pvt. Ltd. (Zen Group), extending our team with an 80+ strong multidisciplinary engineering centre across 11 disciplines.",
    icon: <Building2 className="w-10 h-10" />,
    href: "/our-service/EPCM-solution",
    tag: "Factory Design & EPCM",
    capabilities: [
      "Industrial architecture & structural engineering",
      "Process engineering & automation",
      "Utilities, MEP, HVAC, clean utilities & fire safety systems",
      "Automation & digital integration",
      "EPCM & turnkey project execution",
      "Project Management Consultancy (PMC) & commissioning"
    ]
  },
  {
    id: "food-safety",
    number: "03",
    title: "Food Safety, GMP & Regulatory Excellence",
    tagline: "Building facilities that meet the expectations of regulators, auditors and global customers.",
    desc: "We help organisations implement internationally recognised food safety, GMP, EHS and sustainability standards—from hygienic design during project planning through regulatory compliance and audit readiness during operations.",
    icon: <ShieldCheck className="w-10 h-10" />,
    href: "/our-service/Food-safety",
    tag: "GMP & Compliance",
    capabilities: [
      "GMP & hygienic design",
      "GFSI-recognised food safety systems (FSSC 22000, BRCGS)",
      "US FDA, EU & international regulatory compliance",
      "FSSAI compliance & validation",
      "Food defence & food fraud mitigation",
      "EHS systems, sustainability & audit readiness"
    ]
  },
  {
    id: "legal-advisory",
    number: "04",
    title: "Food Regulatory & Legal Advisory",
    tagline: "Comprehensive legal and regulatory support for the food industry.",
    desc: "Beyond technical compliance, we provide specialised legal and regulatory advisory through our sister concern, Paradigm Law Associates. We assist clients in navigating regulatory requirements, inspections, enforcement actions and legal proceedings under food laws, ensuring practical and effective compliance support.",
    sisterConcern: "Delivered through our dedicated legal practice, Paradigm Law Associates.",
    icon: <Scale className="w-10 h-10" />,
    href: "/our-service/legal-advisory",
    tag: "Legal Advisory",
    capabilities: [
      "Preventive compliance – regulatory reviews & FoSTaC",
      "Statutory compliance – food licences & regulatory filings",
      "Regulatory enforcement & adjudication – inspection support & sampling",
      "Representation before Adjudicating Officers & appellate authorities",
      "Litigation support & expert technical opinions"
    ]
  },
  {
    id: "smart-manufacturing",
    number: "05",
    title: "Operational Excellence & Smart Manufacturing",
    tagline: "Helping factories become safer, leaner and more profitable.",
    desc: "We improve operational performance through structured excellence programmes, lean manufacturing practices and digital transformation initiatives. Our objective is to enhance productivity, quality and profitability while building sustainable systems that enable continuous improvement.",
    sisterConcern: "Delivered through our sister concern, Paradigm Excellence Services LLP, deploying resident consultants on client sites for extended durations to drive sustained change.",
    icon: <Cpu className="w-10 h-10" />,
    href: "/our-service/smrt-manufacturing",
    tag: "Operational Excellence",
    capabilities: [
      "World Class Manufacturing (WCM), 5S, Kaizen & zero-defect initiatives",
      "Lean manufacturing & Six Sigma",
      "Yield improvement, waste reduction & cost optimisation",
      "Digital factory solutions – ERP, IoT & AI-enabled operations",
      "End-to-end supply chain optimisation"
    ]
  }
];

export default function OurServicesHub() {
  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HERO SECTION */}
        <section className="py-20 md:py-28 text-center max-w-4xl mx-auto space-y-6 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              One Partner. Complete Transformation.
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter font-black">
              Our Services
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl md:text-2xl text-gray-700 font-bold leading-relaxed">
              We transform food, beverage, pharmaceutical and process industries — from concept to world-class operations.
            </p>
            <p className="text-base sm:text-lg text-gray-650 leading-relaxed max-w-3xl mx-auto">
              From feasibility studies to commissioning and operational transformation, we partner with clients throughout the complete manufacturing lifecycle — delivering technically sound, commercially viable and globally compliant solutions.
            </p>
          </motion.div>
        </section>

        {/* SERVICES LIST */}
        <section className="py-20 space-y-12">
          {servicesList.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white rounded-3xl border-2 border-black/10 hover:border-[#1A3013] p-8 md:p-12 transition-all duration-300 shadow-sm hover:shadow-2xl flex flex-col lg:flex-row gap-8 lg:gap-12 justify-between"
            >
              <div className="lg:w-2/3 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#1A3013]/5 border border-[#1A3013]/20 flex items-center justify-center text-[#1A3013]">
                    {service.icon}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block">
                      Service {service.number} • {service.tag}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#1A3013] uppercase tracking-tight font-black">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-bold text-green-900 italic pt-1">
                  {service.tagline}
                </p>

                <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                  {service.desc}
                </p>

                {service.sisterConcern && (
                  <p className="text-xs sm:text-sm text-gray-600 bg-[#f8faf5] p-3 rounded-xl border border-black/5 italic">
                    {service.sisterConcern}
                  </p>
                )}
              </div>

              <div className="lg:w-1/3 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-3">
                    Core Offerings:
                  </h3>
                  <ul className="space-y-2 mb-6">
                    {service.capabilities.map((cap, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#1A3013] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.href}
                  className="inline-flex items-center justify-center gap-2 bg-[#1A3013] text-white py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors shadow-md"
                >
                  <span>Explore Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </section>

        {/* CTA */}
        <section className="bg-[#1A3013] text-white p-10 md:p-14 rounded-3xl text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-black">
            Ready to transform your manufacturing operations?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto text-base">
            Connect with our multidisciplinary teams of engineers, regulatory advisors, and operational specialists.
          </p>
          <div className="pt-2">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-white text-[#1A3013] px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors text-xs shadow-xl"
            >
              <span>Talk to our team →</span>
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}
