"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Clock, 
  Coins, 
  Maximize2, 
  CheckCircle2, 
  ArrowRight, 
  X,
  Factory,
  Sparkles
} from "lucide-react";
import Link from "next/link";

interface Project {
  id: string;
  client: string;
  location: string;
  category: string;
  cost?: string;
  area?: string;
  duration?: string;
  img: string;
  summary: string;
  highlights: string[];
}

const featuredProjects: Project[] = [
  {
    id: "bikaji-bikaner",
    client: "Bikaji Foods",
    location: "Bikaner, Rajasthan",
    category: "Snack Foods & Sweets",
    cost: "140 Cr. (Appx)",
    area: "5.5 Lakh Sq. ft.",
    duration: "2 Years",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    summary: "Complete factory planning, EPCM and utility engineering for a mega snacks manufacturing complex designed to meet US FDA and BRC Global Standards.",
    highlights: [
      "16 snacks lines (Phase I) with throughput planned for 480 TPD",
      "Plant designed to meet US FDA and Global food safety – BRC Standards",
      "Scope involved equipment selection, process engineering, layouting, and utility designing",
      "1 Cr. Kcal thermic fluid heaters, 4 MVA installed power, 100% DG backup",
      "HVAC: 1000 TR of Air conditioning with RH control in packaging areas, 2 stage cooling (over 2 L CFM) systems in rest of the areas"
    ]
  },
  {
    id: "haldirams-nagpur",
    client: "Haldirams",
    location: "Nagpur, Maharashtra",
    category: "Traditional & Western Snacks",
    cost: "80 Cr. (Appx)",
    area: "3.5 Lakh Sq. ft.",
    duration: "1.5 Years",
    img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800",
    summary: "High-capacity facility integration with waste-heat HVAC absorption chillers and automated robotic palletization.",
    highlights: [
      "Multiple lines with throughput planned for 300+ TPD",
      "Plant designed to meet Global food safety standards",
      "Involved in process automation, utility designing, and commissioning",
      "2.5 Cr. Kcal thermic fluid heaters",
      "HVAC using waste heat in VAM chillers for Air conditioning with RH control in packaging areas",
      "Packaging automation with robotic palletization and ASRS for ~8,000 pallet locations"
    ]
  },
  {
    id: "global-gourmet",
    client: "Global Gourmet",
    location: "Gujarat, India",
    category: "Frozen Foods & Export RTS",
    cost: "State-of-the-art facility",
    area: "Integrated Food Park",
    duration: "Fast-track execution",
    img: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&q=80&w=800",
    summary: "Global benchmark in global frozen food business, achieving rapid international approvals from US FDA, EU, and UK retailers.",
    highlights: [
      "Global benchmark in Global Frozen food business",
      "Designing of the factory as per international standards / legislations, customer requirements and COPs – equipment selection, layouting",
      "Equipped with state-of-the-art infrastructure and latest processing technology",
      "Achieved US FDA approval, EU approval, and BRC Certification (Grade A) within 3 months of commissioning (currently certified for A+)",
      "Received approval from TESCO-UK (one of the first Indian companies to get so for frozen in 3P — currently Tesco Blue Certified)",
      "Approved by leading international customers including Trader Joe's, Pillsbury, and Brakes Brothers"
    ]
  },
  {
    id: "everest-mumbai",
    client: "Everest Spices",
    location: "Mumbai, Maharashtra",
    category: "Spices & Seasonings",
    cost: "80 Cr. (Appx)",
    area: "1.2 Lakh Sq. ft.",
    duration: "2.0 Years",
    img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800",
    summary: "Advanced spices blending facility incorporating cryogenic grinding, automatic recipe management, and high-speed packaging.",
    highlights: [
      "Production capacity: 100 MT/day of blended spices",
      "Involved in technology selection, plant design, and utility designing",
      "State-of-the-art infrastructure: grinding, blending, and automatic recipe management",
      "Facility engineered to comply with international food safety standards & high productivity",
      "High-speed packaging lines and cryogenic grinding for high-quality spice volatiles preservation"
    ]
  },
  {
    id: "everest-umergaon",
    client: "Everest Spices",
    location: "Umergaon, Gujarat",
    category: "Mega Spice Processing Complex",
    cost: "120 Cr. (Appx)",
    area: "2.5 Lakh Sq. ft.",
    duration: "1.5 Years",
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
    summary: "Next-generation spice manufacturing hub with 400 MT/day capacity, substantial manpower reduction, and multi-tier ASRS automation.",
    highlights: [
      "Infrastructure designed for 400 MT/day blended spices",
      "Primary design objective: major reduction in manpower through intelligent material handling",
      "Involved in process engineering, technology selection, utility engineering, and project management",
      "High-throughput grinding lines with recipe automation and in-house analytical testing laboratory",
      "Automatic Storage & Retrieval Systems (ASRS) for raw materials (2,000 pallets) and finished goods/packaging materials (9,000 pallet locations)"
    ]
  }
];

const additionalProjects = [
  { name: "Haldiram Maples More", detail: "Snacks & savouries production facility" },
  { name: "Haldiram Delhi", detail: "Confectionery & modern food processing units" },
  { name: "Bikaji Bakery Bangalore", detail: "Modern commercial bakery plant infrastructure" },
  { name: "Capital Foods Nahuli", detail: "Ching's Secret sauces, noodles & condiments plant" },
  { name: "Organic India Lucknow", detail: "Certified organic tea, infusions & herbal processing facility" },
  { name: "Laxmi Snacks", detail: "Extruded snacks & high-speed packaging modernization" },
  { name: "Chitale Foods", detail: "Dairy processing & traditional food products facility" }
];

export default function OurWorkPage() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HERO */}
        <section className="py-20 md:py-28 text-center max-w-4xl mx-auto space-y-6 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              PAGE 10 • Track Record & Projects
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter font-black">
              Our Work.
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl sm:text-2xl font-bold text-gray-800 leading-snug">
              Over 500 consulting and engineering assignments delivered across two decades.
            </p>
            <p className="text-base sm:text-lg text-gray-650 leading-relaxed max-w-3xl mx-auto">
              We partner with industry leaders to design, build, and modernize world-class manufacturing plants that set global benchmarks in hygiene, productivity, and engineering precision.
            </p>
          </motion.div>
        </section>

        {/* FEATURED CASE STUDIES */}
        <section className="py-20 space-y-16 border-b border-black/5">
          <div className="mb-8">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Signature Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Featured Manufacturing Facilities
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="space-y-12">
            {featuredProjects.map((project, idx) => (
              <motion.article 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl border-2 border-black/10 hover:border-[#1A3013] overflow-hidden transition-all duration-300 shadow-sm hover:shadow-2xl flex flex-col lg:flex-row"
              >
                <div className="lg:w-2/5 relative min-h-[300px] lg:min-h-full bg-gray-100">
                  <img 
                    src={project.img} 
                    alt={project.client}
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-[#1A3013]">
                    {project.category}
                  </div>
                </div>

                <div className="lg:w-3/5 p-8 md:p-12 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">
                      Case Study 0{idx + 1} • {project.location}
                    </span>
                    <h3 className="text-3xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-4">
                      {project.client}
                    </h3>

                    {/* METRICS ROW */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#f8faf5] border border-black/5 mb-6">
                      {project.cost && (
                        <div>
                          <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider block">Project Cost</span>
                          <span className="text-sm sm:text-base font-black text-[#1A3013]">{project.cost}</span>
                        </div>
                      )}
                      {project.area && (
                        <div>
                          <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider block">Built-up Area</span>
                          <span className="text-sm sm:text-base font-black text-[#1A3013]">{project.area}</span>
                        </div>
                      )}
                      {project.duration && (
                        <div>
                          <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider block">Duration</span>
                          <span className="text-sm sm:text-base font-black text-[#1A3013]">{project.duration}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-base text-gray-750 font-medium mb-6">
                      {project.summary}
                    </p>

                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 mb-3">
                        Project Highlights:
                      </h4>
                      <ul className="space-y-2">
                        {project.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-[#1A3013] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ADDITIONAL KEY PROJECTS */}
        <section className="py-20 border-b border-black/5">
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-2">
              Broad Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Additional Landmark Projects
            </h2>
            <div className="w-16 h-1 bg-[#1A3013] mt-3 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalProjects.map((p, idx) => (
              <div 
                key={p.name}
                className="bg-[#fbfcf9] p-6 rounded-2xl border border-black/10 hover:border-[#1A3013] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Factory className="w-5 h-5 text-[#1A3013]" />
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase">Project 0{idx + 1}</span>
                  </div>
                  <h3 className="text-xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-2">
                    {p.name}
                  </h3>
                  <p className="text-sm text-gray-650">
                    {p.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 text-center">
          <div className="bg-[#1A3013] text-white p-10 md:p-14 rounded-3xl max-w-4xl mx-auto space-y-4">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-black">
              Ready to create your next landmark facility?
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto">
              Our team brings two decades of hands-on EPCM execution and commissioning expertise to your project.
            </p>
            <div className="pt-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white text-[#1A3013] px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-100 transition-colors shadow-lg"
              >
                <span>Discuss Your Project Scope</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
