"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import React from "react";
import {
  GraduationCap,
  X,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  shortBio: string;
  img: string;
  education: string[];
  qualifications: string[];
  expertise: string[];
  leadershipFocus: string[];
  milestones: string[];
}

const team: TeamMember[] = [
  {
    name: "Atul Ganediwala",
    role: "Founder & Managing Director – Paradigm Services Pvt. Ltd. | Director – Zen Consultech Pvt. Ltd. (Zen Group) | Partner – Paradigm Excellence Services LLP | Advisory Board Member – Paradigm Law Associates",
    shortBio: "Nearly 30 years of experience in manufacturing consulting, engineering and business transformation for the food and allied process industries.",
    img: "/Team/Atul_profile.jpg",
    education: [
      "B.Tech. (Food Technology), IIT Kharagpur",
      "M.Tech. (Post-Harvest Engineering), IIT Kharagpur"
    ],
    qualifications: [
      "Founder & Managing Director – Paradigm Services Pvt. Ltd.",
      "Director – Zen Consultech Pvt. Ltd. (Zen Group)",
      "Partner – Paradigm Excellence Services LLP",
      "Advisory Board Member – Paradigm Law Associates",
      "ISO 9000, ISO 22000 Lead Auditor & Trainer",
      "BRC Approved Training Provider for Asian Subcontinent since 2006",
      "Lead Instructor – Preventive Controls for Human Foods (US FDA)",
      "Principal Consultant – NBQP, Quality Council of India (QCI)",
      "APEDA Approved Consultant"
    ],
    expertise: [
      "An IIT Kharagpur alumnus, Atul has successfully led the planning, design, engineering and commissioning of manufacturing facilities ranging from greenfield developments and brownfield expansions to capacity enhancement and plant modernisation projects.",
      "His expertise spans manufacturing strategy, technology evaluation, factory planning, EPCM, process engineering, GMP, regulatory compliance, commissioning and operational excellence.",
      "Under his leadership, Paradigm has evolved into a multidisciplinary consulting and engineering organisation that integrates strategy, engineering, food safety, regulatory advisory and operational excellence to deliver end-to-end manufacturing solutions.",
      "Recognised for his expertise in the design and development of world-class manufacturing facilities, GMP, hygienic engineering, food safety systems and manufacturing excellence.",
      "Has advised promoters, entrepreneurs, multinational companies and investors in establishing globally compliant manufacturing operations while helping organisations improve productivity, quality and long-term business performance."
    ],
    leadershipFocus: [
      "Manufacturing Strategy & Business Transformation",
      "Greenfield & Brownfield Manufacturing Projects",
      "Factory Design, Engineering & EPCM",
      "Specialist in GMP, Food Safety",
      "Hygienic Engineering & Regulatory Compliance",
      "Operational Excellence & Smart Manufacturing",
      "Leadership Development & Capability Building"
    ],
    milestones: ["30+ Years Experience", "IIT Kharagpur Alumnus", "Multidisciplinary Leader"]
  },
  {
    name: "Nagesh S. Walimbe",
    role: "Ex-Director & Mentor – Paradigm Services Pvt. Ltd. | Founder Chairman – Zen Consultech Pvt. Ltd. (Zen Group)",
    shortBio: "Industry veteran with over 40 years of experience in process engineering, manufacturing facility design and project execution.",
    img: "/team/NS.png",
    education: ["B.Tech. (Chemical Engineering), IIT Bombay"],
    qualifications: [
      "Ex-Director & Mentor – Paradigm Services Pvt. Ltd.",
      "Founder Chairman – Zen Consultech Pvt. Ltd. (Zen Group)",
      "Senior Technical Advisor – Process Scale-Up & Chemical Engineering"
    ],
    expertise: [
      "N. S. Walimbe is an industry veteran with over 40 years of experience in process engineering, manufacturing facility design and project execution.",
      "As Ex-Director and Mentor at Paradigm Services, he provides strategic guidance in process engineering, complex unit operations and the design of world-class manufacturing facilities for the food, chemical and allied process industries.",
      "An IIT Bombay alumnus, Mr. Walimbe has successfully led the conceptualisation, design, engineering and commissioning of numerous greenfield and brownfield manufacturing projects.",
      "His expertise spans heat and mass transfer, separation processes, reaction engineering, process optimisation, process scale-up and complex unit operations.",
      "Instrumental in expanding Paradigm's engineering capabilities in the food sector by bringing decades of process engineering expertise to the design and development of food manufacturing facilities."
    ],
    leadershipFocus: [
      "Process Engineering & Technology Development",
      "Manufacturing Process Design & Scale-up",
      "Food & Chemical Manufacturing Facilities",
      "Heat & Mass Transfer & Unit Operations",
      "GMP-Oriented Plant Design & Commissioning",
      "Process Optimisation & Manufacturing Excellence"
    ],
    milestones: ["40+ Years Engineering", "IIT Bombay Alumnus", "Process Design Icon"]
  },
  {
    name: "Rajinikanth Bathula",
    role: "Founder & Managing Director – Zen Consultech Pvt. Ltd. | Director – Projects, Paradigm Services Pvt. Ltd.",
    shortBio: "Accomplished engineering and project management professional with extensive experience in planning, engineering and execution of complex industrial projects.",
    img: "/Team/RJ.png",
    education: ["B.E. (Mechanical Engineering), JNTU"],
    qualifications: [
      "Founder & Managing Director – Zen Consultech Pvt. Ltd.",
      "Director – Projects, Paradigm Services Pvt. Ltd.",
      "Head of Multidisciplinary Engineering Operations"
    ],
    expertise: [
      "Leads the successful execution of manufacturing projects from detailed engineering through commissioning.",
      "With experience across the food, biotechnology, pharmaceutical, chemical and allied process industries, his expertise covers engineering coordination, project planning, procurement, construction management, commissioning and overall project delivery.",
      "Leads the multidisciplinary engineering and project execution teams at Zen Consultech, which form the engineering backbone for engineering projects undertaken by Paradigm.",
      "Works across process, architectural, civil, structural, mechanical, electrical, plumbing, HVAC, automation and project management disciplines to ensure seamless coordination.",
      "Transforms engineering designs into safe, efficient and fully operational manufacturing facilities through disciplined execution, rigorous project control and close stakeholder collaboration."
    ],
    leadershipFocus: [
      "Project Planning & Execution",
      "EPCM & Project Management Consultancy (PMC)",
      "Multidisciplinary Engineering Leadership",
      "Engineering Coordination & Project Delivery",
      "Construction Management & Commissioning",
      "Procurement & Contract Management"
    ],
    milestones: ["Project Delivery Expert", "Zen Consultech MD", "Commissioning Authority"]
  },
  {
    name: "Jayesh Bhatt",
    role: "Technical Director – Technical & Regulatory, Paradigm Services Pvt. Ltd.",
    shortBio: "Heads the Food Safety, Quality and Regulatory Services division at Paradigm with extensive expertise in global certification standards and audit readiness.",
    img: "/Team",
    education: [
      "M.Sc. (Agricultural & Food Technology), J.N.K.V.V., Jabalpur",
      "MBA (Operations Research & International Business Management), IMT, Delhi"
    ],
    qualifications: [
      "Technical Director – Technical & Regulatory, Paradigm Services Pvt. Ltd.",
      "Registered with Quality Council of India (QCI) as HACCP/FSMS Consultant",
      "Qualified Lead Auditor for FSSC 22000, ISO 14001 and other management systems",
      "Six Sigma Green Belt",
      "FSSAI-approved FoSTaC Train-the-Trainer for Manufacturing and Oil"
    ],
    expertise: [
      "Heads the Food Safety, Quality and Regulatory Services division at Paradigm.",
      "Brings extensive experience in developing, implementing and auditing food safety and quality management systems, helping food businesses achieve regulatory compliance and globally recognised certification standards.",
      "Has led infrastructure gap assessments, documentation development, implementation programmes, internal audits and training assignments for a wide range of food manufacturing organisations.",
      "Expertise covers GMP, GHP, HACCP, FSSC 22000, ISO 22000, ISO 9001, ISO 14001, BRCGS, US FDA FSMA and other internationally recognised food safety standards.",
      "Recognised food safety trainer and regulatory consultant across the manufacturing sector."
    ],
    leadershipFocus: [
      "Food Safety & Quality Management Systems",
      "GMP, GHP & HACCP Implementation",
      "FSSC 22000, BRCGS & ISO Management Systems",
      "Regulatory Compliance & Audit Readiness",
      "Food Safety Training & Capability Development",
      "Documentation, Internal Audits & Gap Assessments"
    ],
    milestones: ["QCI Registered Consultant", "Lead Auditor FSSC 22000", "FoSTaC Master Trainer"]
  },
  {
    name: "Dr. Siddheshwarr N. Rindhe",
    role: "CEO – Paradigm Law Associates | Technical Director – Paradigm Services Pvt. Ltd.",
    shortBio: "Senior food safety, regulatory and technical leader with nearly 20 years of experience spanning multinational food companies, consulting and regulatory advisory.",
    img: "/Team",
    education: [
      "M.V.Sc. (Veterinary Public Health), Bombay Veterinary College, MAFSU",
      "B.V.Sc. & A.H., Nagpur Veterinary College",
      "Currently pursuing LL.B."
    ],
    qualifications: [
      "CEO – Paradigm Law Associates",
      "Technical Director – Paradigm Services Pvt. Ltd.",
      "Former Leadership Roles at Vista Processed Foods (OSI Group), Godrej Tyson Foods, and Global Gourmet",
      "National Resource Person for FSSAI / FoSTaC programmes",
      "Collaborator with FAO, WHO and WOAH on antimicrobial resistance initiatives",
      "CII FACE National Food Safety Awards Assessor & Food Testing Laboratory Assessor"
    ],
    expertise: [
      "Leads Technical, Regulatory and Governance functions while driving strategic business development, new service initiatives and market expansion.",
      "As CEO of Paradigm Law Associates, plays a pivotal role in integrating technical expertise with food regulatory and legal advisory services.",
      "Hands-on experience across poultry, meat, seafood, processed foods, dairy, beverages, fruit and vegetable processing, feed, spices and allied food sectors.",
      "Core expertise covers food safety and quality management systems, regulatory affairs, hygienic design, ESG systems, laboratory quality systems, technical due diligence, vendor development, and governance frameworks.",
      "Has successfully implemented and audited international standards including FSSC 22000, BRCGS, HACCP, SQF, FAMI-QS and ISO management systems, providing regulatory support covering FSSAI and international labelling for multiple global markets.",
      "Combines deep technical knowledge with food law interpretation and compliance strategy through his legal background."
    ],
    leadershipFocus: [
      "Food Safety, Quality & ESG Systems",
      "Food Regulatory Affairs & Food Laws",
      "Technical Governance & Compliance Strategy",
      "FSSC 22000, BRCGS, HACCP, SQF & Global Standards",
      "Hygienic Design, Technical Due Diligence & Laboratory Systems",
      "Food Labelling & International Regulatory Compliance",
      "Training, Capability Building & Food Safety Culture",
      "Business Development & Strategic Growth Initiatives"
    ],
    milestones: ["20+ Years Global Leadership", "CEO Paradigm Law", "FSSAI National Resource Person"]
  },
  {
    name: "Amol Thorat",
    role: "Partner – Paradigm Excellence Services LLP",
    shortBio: "Operational Excellence and Lean Transformation specialist with over 18 years of experience helping organisations improve productivity, quality, cost, delivery and overall performance.",
    img: "",
    education: [
      "Master in Supply Chain Management",
      "B.E. (Electronics & Telecommunication Engineering)",
      "Certified Lean Consultant",
      "Six Sigma Black Belt & Green Belt"
    ],
    qualifications: [
      "Partner – Paradigm Excellence Services LLP",
      "Expert Faculty with Confederation of Indian Industry (CII)",
      "CII FACE Award Assessor",
      "Qualified Master Trainer and Consultant under Ministry of MSME's ZED (Zero Defect Zero Effect) programme"
    ],
    expertise: [
      "Leads the Operational Excellence practice, enabling organisations to build world-class manufacturing systems through structured improvement methodologies, leadership development and capability building.",
      "Extensive hands-on experience designing and implementing Lean, Six Sigma, World Class Manufacturing (WCM), Kaizen, TPM, Value Stream Mapping (VSM), supply chain optimisation, process improvement, and waste reduction.",
      "Has partnered with leading organisations across food, FMCG and manufacturing including Everest Spices, Bikaji Foods, Chitale Foods, and Capital Foods (Ching's).",
      "Actively drives the integration of Digital Transformation, Industry 4.0, IoT-enabled manufacturing, data-driven performance management and smart factory initiatives.",
      "Focuses on combining Lean principles with digital technologies to help organisations build connected, intelligent and future-ready manufacturing operations."
    ],
    leadershipFocus: [
      "Operational Excellence & Business Transformation",
      "Lean Manufacturing & Six Sigma",
      "World Class Manufacturing (WCM), Kaizen, TPM & Continuous Improvement",
      "Digital Transformation, Industry 4.0 & IoT-Enabled Smart Manufacturing",
      "Supply Chain & Process Optimisation",
      "Leadership Development & Capability Building"
    ],
    milestones: ["18+ Years OpEx Transformation", "Six Sigma Black Belt", "CII Expert Faculty"]
  }
];

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <main className="min-h-screen bg-white text-[#1A3013] font-afaca">

      {/* HEADER SECTION */}
      <section className="py-16 md:py-20 bg-[#fbfcf9] border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#1A3013] leading-none tracking-tighter uppercase font-black">
              Our Team
            </h1>
          </motion.div>
        </div>
      </section>

      {/* TEAM MEMBERS LIST (IMAGE ON LEFT, CONTENT ON RIGHT) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="space-y-8">
          {team.map((member) => (
            <article
              key={member.name}
              className="bg-white rounded-3xl border-2 border-black/10 hover:border-[#1A3013] overflow-hidden transition-all duration-300 hover:shadow-2xl flex flex-col md:flex-row group"
            >
              {/* Left Side: Photo & Badges */}
              <div className="w-full md:w-80 lg:w-96 shrink-0 p-6 lg:p-8 flex flex-col justify-between items-center border-b md:border-b-0 md:border-r border-black/10">
                <div className="w-full flex flex-col items-center">
                  {/* Dedicated 4:5 aspect ratio headshot container so ANY image fits crisp, centered, and unclipped */}
                  <div className="relative w-full max-w-[280px] md:max-w-none aspect-[4/5] rounded-2xl overflow-hidden bg-white">
                    <img
                      src={member.img}
                      alt="Image not Found"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Member Milestones / Badges underneath photo */}
                  <div className="w-full mt-5 flex flex-wrap gap-1.5 justify-center">
                    {member.milestones.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className="text-[11px] font-bold text-[#1A3013] bg-white/90 px-3 py-1 rounded-full border border-black/10 shadow-xs text-center"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: All Content */}
              <div className="p-6 md:p-8 lg:p-10 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#1A3013] uppercase tracking-tight">
                      {member.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-bold text-[#2d5a27] leading-relaxed uppercase tracking-wider mt-1.5">
                      {member.role}
                    </p>
                  </div>

                  {/* Education Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {member.education.map((edu, eIdx) => (
                      <div
                        key={eIdx}
                        className="inline-flex items-center gap-1.5 text-xs text-gray-700 font-semibold bg-[#f8faf5] px-3 py-1.5 rounded-lg border border-black/5"
                      >
                        <GraduationCap className="w-3.5 h-3.5 text-[#1A3013] shrink-0" />
                        <span>{edu}</span>
                      </div>
                    ))}
                  </div>

                  {/* Short Bio */}
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed pt-2 border-t border-gray-100 font-normal">
                    {member.shortBio}
                  </p>

                  {/* Leadership Focus */}
                  <div className="pt-2">
                    <span className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">
                      Leadership Focus
                    </span>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {member.leadershipFocus.map((focus, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-gray-800 bg-[#fbfcf9] p-2.5 rounded-xl border border-black/5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1A3013] shrink-0 mt-0.5" />
                          <span className="leading-snug">{focus}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="pt-4 border-t border-gray-100 flex justify-end">
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="w-full sm:w-auto py-3 px-6 bg-[#1A3013]/5 hover:bg-[#1A3013] hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider text-[#1A3013] transition-all flex items-center justify-center gap-2 border border-[#1A3013]/20 shadow-xs"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FULL BIO MODAL */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="bg-white w-full max-w-4xl max-h-[85vh] rounded-3xl shadow-2xl relative overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-6 border-b border-gray-100 bg-[#f8faf5]">
                <div className="w-20 h-24 sm:w-24 sm:h-28 shrink-0 rounded-2xl overflow-hidden border border-black/10 shadow-sm bg-white">
                  <img
                    src={selectedMember.img}
                    alt={selectedMember.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-2xl md:text-3xl font-black text-[#1A3013] uppercase tracking-tight">
                    {selectedMember.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2d5a27] font-bold mt-1 leading-snug">
                    {selectedMember.role}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors shrink-0"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>

              <div className="p-6 md:p-10 overflow-y-auto space-y-8">
                {/* Education */}
                <div>
                  <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-gray-400 mb-3">
                    Education & Credentials
                  </h4>
                  <div className="space-y-1.5">
                    {selectedMember.education.map((edu, i) => (
                      <p key={i} className="text-sm font-bold text-[#1A3013] flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-[#1A3013]" />
                        <span>{edu}</span>
                      </p>
                    ))}
                  </div>
                </div>

                {/* Professional Biography */}
                <div>
                  <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-gray-400 mb-3">
                    Professional Biography
                  </h4>
                  <div className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed">
                    {selectedMember.expertise.map((exp, i) => (
                      <p key={i}>{exp}</p>
                    ))}
                  </div>
                </div>

                {/* Leadership Focus */}
                <div>
                  <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-gray-400 mb-3">
                    Leadership Focus & Core Expertise
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedMember.leadershipFocus.map((focus, i) => (
                      <div key={i} className="flex items-start gap-2 bg-[#f8faf5] p-3 rounded-xl border border-gray-100 text-xs text-gray-800 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#1A3013] shrink-0 mt-0.5" />
                        <span>{focus}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
