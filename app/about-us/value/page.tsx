"use client";

import { motion } from "framer-motion";
import { 
  Lightbulb, 
  Shield, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  Leaf, 
  Eye, 
  Target, 
  HeartHandshake 
} from "lucide-react";

export default function ValueAndMission() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const values = [
    {
      title: "Technical Excellence",
      desc: "We continuously build our expertise to deliver innovative, practical and future-ready solutions.",
      icon: <Lightbulb className="w-6 h-6 text-[#1A3013]" />
    },
    {
      title: "Integrity & Trust",
      desc: "We act with honesty, transparency and professionalism, earning trust through every engagement.",
      icon: <Shield className="w-6 h-6 text-[#1A3013]" />
    },
    {
      title: "Client Success",
      desc: "We measure our success by the lasting value we create for our clients.",
      icon: <TrendingUp className="w-6 h-6 text-[#1A3013]" />
    },
    {
      title: "Quality Without Compromise",
      desc: "We deliver solutions that meet the highest standards of engineering, safety and compliance.",
      icon: <CheckCircle className="w-6 h-6 text-[#1A3013]" />
    },
    {
      title: "Accountability",
      desc: "We take ownership of our commitments and deliver with discipline, responsibility and respect for timelines.",
      icon: <Clock className="w-6 h-6 text-[#1A3013]" />
    },
    {
      title: "Sustainability",
      desc: "We promote responsible engineering that balances business performance with environmental stewardship.",
      icon: <Leaf className="w-6 h-6 text-[#1A3013]" />
    },
  ];

  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-32">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* HEADER */}
        <section className="text-center py-16 md:py-24 border-b border-black/5">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              Guiding Principles
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-[#1A3013] tracking-tighter uppercase font-black">
              Vision, Mission & Values
            </h1>
            <div className="w-24 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
            <p className="mt-6 text-xl md:text-2xl font-bold text-gray-800 max-w-3xl mx-auto">
              Helping organizations design, build, improve and sustain world-class manufacturing facilities.
            </p>
          </motion.div>
        </section>

        {/* SECTION 1: VISION & MISSION */}
        <section className="py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch border-b border-black/5">
          {/* VISION */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 rounded-3xl bg-[#f8faf5] border-2 border-black/10 hover:border-[#1A3013] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#1A3013]/20 flex items-center justify-center text-[#1A3013] mb-6">
                <Eye className="w-7 h-7" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1A3013]/70 block mb-2">
                Our Vision
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-6">
                To be the world’s most trusted partner in manufacturing transformation.
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Enabling organisations to build safer, smarter, more sustainable and globally competitive manufacturing enterprises.
              </p>
            </div>
          </motion.div>

          {/* MISSION */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 rounded-3xl bg-[#f8faf5] border-2 border-black/10 hover:border-[#1A3013] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#1A3013]/20 flex items-center justify-center text-[#1A3013] mb-6">
                <Target className="w-7 h-7" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1A3013]/70 block mb-2">
                Our Mission
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-6">
                Integrated manufacturing transformation across the lifecycle.
              </h2>
              <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
                <p>
                  We partner with organisations to design, build, improve and transform manufacturing businesses through integrated engineering, technology, food safety, regulatory, legal and operational excellence solutions.
                </p>
                <p className="pt-2 border-t border-black/10 text-sm md:text-base italic text-gray-600">
                  By combining multidisciplinary expertise with practical execution, we deliver measurable improvements in quality, compliance, productivity and business performance across the entire manufacturing lifecycle—from concept and strategy through engineering, commissioning and continuous improvement.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 2: OUR 6 CORE VALUES */}
        <section className="py-24 border-b border-black/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              Core Principles
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#1A3013] uppercase tracking-tight font-black">
              Our Values
            </h2>
            <div className="w-20 h-1.5 bg-[#1A3013] mx-auto mt-4 rounded-full" />
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {values.map((v, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="bg-white p-8 rounded-3xl border-2 border-black/10 hover:border-[#1A3013] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 bg-[#1A3013]/5 border border-[#1A3013]/20 rounded-2xl flex items-center justify-center mb-6">
                    {v.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">
                    Value 0{i + 1}
                  </span>
                  <h3 className="text-xl font-black text-[#1A3013] uppercase tracking-tight font-black mb-3">
                    {v.title}
                  </h3>
                  <p className="text-base text-gray-650 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* SECTION 3: OUR PROMISE */}
        <section className="py-20">
          <div className="bg-[#1A3013] text-white p-10 md:p-16 rounded-[2.5rem] text-center max-w-5xl mx-auto space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto text-white mb-2">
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
          </div>
        </section>

      </main>
    </div>
  );
}
