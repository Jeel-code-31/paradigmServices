"use client";

import { motion } from "framer-motion";
import { FlaskConical, Utensils, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ClientItem {
  name: string;
  logo: string;
}

const foodClients: ClientItem[] = [
  { name: "Amul", logo: "/logos/amul.svg" },
  { name: "Everest", logo: "/logos/everest.png" },
  { name: "ITC", logo: "/logos/itc.svg" },
  { name: "Organic India", logo: "/logos/organic.png" },
  { name: "Parle", logo: "/logos/parle.svg" },
  { name: "Godrej", logo: "/logos/godrej.svg" },
  { name: "Fazlani", logo: "/logos/fazlani.png" },
  { name: "Unilever", logo: "/logos/unilever.svg" },
  { name: "Bikaji", logo: "/logos/bikaji.png" },
  { name: "ADF", logo: "/logos/adf.jpg" },
  { name: "Ferrero", logo: "/logos/ferrero.svg" },
  { name: "Annamrita", logo: "/logos/annamrita.jpg" },
  { name: "Capricorn", logo: "/logos/capricorn.png" },
  { name: "Ching's", logo: "/logos/chings.png" },
  { name: "Chitale Dairy", logo: "/logos/chitale.svg" },
  { name: "Jubilant Industries", logo: "/logos/jubilant.svg" },
  { name: "Diageo", logo: "/logos/diageo.svg" },
  { name: "Dohler", logo: "/logos/dohler.svg" },
  { name: "Foodland", logo: "/Clients/foodland.jpg" },
  { name: "Frooti", logo: "/logos/frooti.svg" },
  { name: "Global Gourmet", logo: "/Clients/global.jpg" },
  { name: "Godrej Tyson", logo: "/logos/godrej_tyson.jpg" },
  { name: "Haldiram", logo: "/logos/haldirams.svg" },
  { name: "IBM", logo: "/logos/ibm.svg" },
  { name: "Infosys", logo: "/logos/infosys.svg" },
  { name: "Jindal", logo: "/logos/jindal.jpg" },
  { name: "Kellogg's", logo: "/logos/kelloggs.svg" },
  { name: "Mapro", logo: "/logos/mapro.png" },
  { name: "MM International", logo: "/logos/mm_international.jpg" },
  { name: "Monginis", logo: "/logos/monginis.jpg" },
  { name: "Morde", logo: "/logos/morde.jpg" },
  { name: "Nandini", logo: "/logos/nandini.jpg" },
  { name: "NHC", logo: "/logos/nhc.jpg" },
  { name: "Novartis", logo: "/logos/novartis.jpg" },
  { name: "Oceanaa", logo: "/logos/oceanaa.jpg" },
  { name: "Westbridge", logo: "/logos/westbridge.jpg" },
  { name: "Weikfield", logo: "/logos/weikfield.jpg" },
  { name: "Walmart", logo: "/logos/walmart.svg" },
  { name: "Vadilal", logo: "/logos/vadilal.svg" },
  { name: "United Spirits", logo: "/logos/united_spirits.jpg" },
  { name: "Taj", logo: "/logos/taj.jpg" },
  { name: "SSL", logo: "/logos/ssl.jpg" },
  { name: "Sopariwala Exports", logo: "/logos/sopariwala.jpg" },
  { name: "SAF Yeast", logo: "/logos/saf_yeast.jpg" },
  { name: "Ramdev", logo: "/logos/ramdev.jpg" },
  { name: "Positive Packaging", logo: "/logos/positive_packaging.jpg" },
  { name: "Parakh Agro", logo: "/logos/parakh_agro.jpg" },
  { name: "Big Bazaar", logo: "/logos/big_bazaar.jpg" },
  { name: "Theobroma", logo: "/Clients/theobroma.png" },
  { name: "Tata Chemicals", logo: "/Clients/tata.png" },
  { name: "Real Namkeen", logo: "/Clients/real.webp" },
  { name: "Rakesh Masala", logo: "/Clients/rakesh.png" },
  { name: "Jabs International", logo: "/Clients/j.webp" },
  { name: "Continental Coffee", logo: "/Clients/c.webp" },
  { name: "Haldiram Nagpur", logo: "/Clients/haldiram.jpg" },
  { name: "24 Myntra Organic", logo: "/Clients/24.webp" },
  { name: "Vista", logo: "/logos/vista.svg" },
  { name: "Verka", logo: "/Clients/verka.png" },
  { name: "Chitale Foods", logo: "/Clients/Chintal.webp" },
  { name: "Vasant Masala", logo: "/Clients/vasant.jpg" },
  { name: "Thorat Bandhu", logo: "/Clients/t.webp" },
  { name: "Fazlani Export", logo: "/Clients/f.webp" },
  { name: "Suruchi Spices", logo: "/Clients/s.webp" },
  { name: "Srini Food Park", logo: "/Clients/ss.webp" },
  { name: "Smith and Jones", logo: "/Clients/smith.webp" },
  { name: "Satvam Spices", logo: "/Clients/s1.webp" },
  { name: "Roha", logo: "/logos/roha.svg" },
  { name: "Mota Chips", logo: "/Clients/mota.webp" },
  { name: "Karachi Bakery", logo: "/Clients/k.webp" },
  { name: "Chitale Bandhu", logo: "/logos/chitale.svg" },
  { name: "Chitale Agro", logo: "/logos/chitale.svg" },
  { name: "Blue Bird", logo: "/Clients/blue.webp" },
  { name: "Parakh Foods", logo: "/logos/parakh_agro.jpg" },
];

const pharmaClients: ClientItem[] = [
  { name: "Dr. Reddy's", logo: "/Chemical_logo/drreddys.svg" },
  { name: "Veer Chemie", logo: "/Chemical_logo/veer.webp" },
  { name: "Tyche Industries", logo: "/Chemical_logo/t.webp" },
  { name: "Sun Pharma", logo: "/Chemical_logo/sun.webp" },
  { name: "SAI", logo: "/Chemical_logo/sai.webp" },
  { name: "Rampex", logo: "/Chemical_logo/ram.webp" },
  { name: "Aurobindo", logo: "/Chemical_logo/au.webp" },
  { name: "Prasad Seeds", logo: "/Chemical_logo/p.webp" },
  { name: "Cadila", logo: "/Chemical_logo/canda.jpg" },
  { name: "Piramal", logo: "/Chemical_logo/pp.webp" },
  { name: "Patanjali", logo: "/Chemical_logo/patan.webp" },
  { name: "Natco", logo: "/Chemical_logo/natco.webp" },
  { name: "Coca-Cola", logo: "/Chemical_logo/coca.webp" },
  { name: "Nagarjuna", logo: "/Chemical_logo/naga.webp" },
  { name: "Micro Labs", logo: "/Chemical_logo/microlabs.webp" },
  { name: "Malladi", logo: "/Chemical_logo/Malladi.webp" },
  { name: "Lauras Labs", logo: "/Chemical_logo/lab.svg" },
  { name: "Intas", logo: "/Chemical_logo/i.webp" },
  { name: "Fortune Biotech", logo: "/Chemical_logo/fortune.webp" },
  { name: "Concord", logo: "/Chemical_logo/concord.webp" },
  { name: "Bayer", logo: "/Chemical_logo/Bayer.webp" },
  { name: "Avra", logo: "/Chemical_logo/avra.webp" },
  { name: "Avon", logo: "/Chemical_logo/avon.svg" },
  { name: "Aryaansh", logo: "/Chemical_logo/aryaansh.svg" },
  { name: "Sresta", logo: "/Chemical_logo/ss.webp" },
  { name: "2M", logo: "/Chemical_logo/twom.svg" },
  { name: "AMRI", logo: "/Chemical_logo/aa.webp" },
  { name: "Alufluoride", logo: "/Chemical_logo/at.webp" },
  { name: "Krebs", logo: "/Chemical_logo/krebs.svg" },
  { name: "Alivira", logo: "/Chemical_logo/ala.svg" },
  { name: "Omya", logo: "/Chemical_logo/omya.webp" }
];

export default function ClientelePage() {
  return (
    <div className="min-h-screen bg-white font-afaca pt-4 pb-24 text-[#1A3013]">
      <main className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* HERO */}
        <section className="py-16 md:py-24 text-center max-w-4xl mx-auto space-y-4 border-b border-black/5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#1A3013] uppercase block mb-3">
              Trusted Partnerships
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#1A3013] uppercase leading-none tracking-tighter">
              Clientele
            </h1>
          </motion.div>
        </section>

        {/* FOOD & FMCG SECTION */}
        <section className="py-16 border-b border-black/5">
          <div className="flex items-center gap-3 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1A3013] uppercase tracking-tight">
                Major Clients in Food & FMCG
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {foodClients.map((client) => (
              <div
                key={client.name}
                title={client.name}
                className="bg-white p-4 sm:p-6 flex items-center justify-center min-h-[110px] sm:min-h-[130px] h-[110px] sm:h-[130px] group shadow-xs hover:-translate-y-1"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-16 sm:max-h-20 max-w-[140px] sm:max-w-[170px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>

        {/* PHARMA & CHEMICALS SECTION */}
        <section className="py-16 border-b border-black/5">
          <div className="flex items-center gap-3 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1A3013] uppercase tracking-tight">
                Major Clients in Pharma & Chemicals
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {pharmaClients.map((client) => (
              <div
                key={client.name}
                title={client.name}
                className="bg-white p-4 sm:p-6 flex items-center justify-center min-h-[200px] sm:min-h-[230px] h-[210px] sm:h-[230px] group shadow-xs hover:-translate-y-1"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-20 sm:max-h-24 max-w-[240px] sm:max-w-[170px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
