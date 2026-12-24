import IndiaPresenceMap from "@/components/IndiaPresenceMap";

const heroCallouts = [
  {
    label: "Plant Engineering Design",
    top: "12%",
    left: "44%",
    lineHeight: 55,
  },
  {
    label: "Food Technical & Regulatory",
    top: "14%",
    left: "67%",
    lineHeight: 150,
  },
  {
    label: "Project Management",
    top: "27%",
    left: "56%",
    lineHeight: 115,
  },
  {
    label: "Utility Design",
    top: "31%",
    left: "44%",
    lineHeight: 115,
  },
  {
    label: "Construction",
    top: "40%",
    left: "51%",
    lineHeight: 110,
  },
  {
    label: "Technology",
    top: "46%",
    left: "76%",
    lineHeight: 90,
  },
  {
    label: "Architecture",
    top: "49%",
    left: "63%",
    lineHeight: 90,
  },
  {
    label: "Process Design",
    top: "49%",
    left: "33%",
    lineHeight: 115,
  },
  {
    label: "Procurement",
    top: "59%",
    left: "43%",
    lineHeight: 105,
  },
];

const whatWeDoItems = [
  {
    title: "Technical Advisory",
    image: "/technical-advisory.png",
    description:
      "Project feasibility, technology, new product development, sourcing, food safety standards and global best practices",
  },
  {
    title: "Regulatory Advisory",
    image: "/regulatory-advisory.png",
    description:
      "Compliance to food laws, labels and claims validation, risk analysis, Consumers Compliance",
  },
  {
    title: "Engineering",
    image: "/engineering.png",
    description:
      "Basic & detailed Engineering, infrastructure design, project management services, supervision",
  },
  {
    title: "Operational Excellence",
    image: "/operational-excellence.png",
    description:
      "Optimize cost and setting up highly efficient factory with aligning people to deliver the optimum output.",
  },
];

export default function Home() {
  return (
    <main className="bg-white text-[#222222] font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[460px] md:min-h-[540px] lg:min-h-[590px] overflow-hidden bg-[#dce6ea]">
        <img
          src="/Hero.png"
          alt="Paradigm Industrial Facility"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-[400px] md:min-h-[540px] lg:min-h-[590px] flex flex-col justify-between py-10 md:py-14">
          {/* Left Frosted Stats 2x2 Grid Card */}
          <div className="w-full max-w-[300px] bg-white/65 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm overflow-hidden grid grid-cols-2">
            <div className="px-5 py-6 text-center border-r border-b border-gray-500/35">
              <div className="text-3xl sm:text-4xl font-bold text-[#111111] leading-none">
                24<sup className="text-xl font-bold">+</sup>
              </div>
              <div className="text-[14px] text-[#111111] font-medium mt-1.5 leading-snug">
                Years
                <br />
                working
              </div>
            </div>

            <div className="px-5 py-6 text-center border-b border-gray-500/35">
              <div className="text-3xl sm:text-4xl font-bold text-[#111111] leading-none">
                400<sup className="text-xl font-bold">+</sup>
              </div>
              <div className="text-[14px] text-[#111111] font-medium mt-1.5 leading-snug">
                Projects
                <br />
                completed
              </div>
            </div>

            <div className="px-5 py-6 text-center border-r border-gray-500/35">
              <div className="text-3xl sm:text-4xl font-bold text-[#111111] leading-none">
                110<sup className="text-xl font-bold">+</sup>
              </div>
              <div className="text-[14px] text-[#111111] font-medium mt-1.5 leading-snug">
                Team
                <br />
                on board
              </div>
            </div>

            <div className="px-5 py-6 text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#111111] leading-none">
                30<sup className="text-xl font-bold">+</sup>
              </div>
              <div className="text-[14px] text-[#111111] font-medium mt-1.5 leading-snug">
                Running
                <br />
                Projects
              </div>
            </div>
          </div>

          {/* Mobile Callout Badges Fallback */}
          <div className="flex flex-wrap gap-2 mt-6 md:hidden">
            {heroCallouts.map((item) => (
              <span
                key={item.label}
                className="bg-white/90 text-[#1f2937] text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm"
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop Annotated Plant Callout Labels with Dashed Vertical Lines */}
        <div className="hidden md:block absolute inset-0 z-10 pointer-events-none max-w-[1200px] mx-auto">
          {heroCallouts.map((item) => (
            <div
              key={item.label}
              style={{ top: item.top, left: item.left }}
              className="absolute -translate-x-1/2 flex flex-col items-center"
            >
              <span className="bg-white/90 text-[#1f2937] text-[12px] lg:text-[13px] font-medium px-3.5 py-1.5 rounded-lg shadow-sm whitespace-nowrap">
                {item.label}
              </span>
              <div
                style={{ height: `${item.lineHeight}px` }}
                className="w-0 border-l border-dashed border-white/90"
              />
              <span className="w-2.5 h-2.5 rounded-full bg-white shadow" />
            </div>
          ))}
        </div>
      </section>

      {/* 2. WHAT WE DO SECTION */}
      <section className="bg-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111111] mb-3">
              What we do
            </h2>
            <p className="text-[14px] text-[#333333] leading-relaxed">
              We provide consulting services right from understanding market opportunities, developing products and processes, setting up the plant infrastructure, deploying food safety practices &amp; improvising business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {whatWeDoItems.map((item) => (
              <div key={item.title} className="flex flex-col">
                <div className="w-full aspect-[16/10] bg-gray-100 overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <h3 className="text-[16px] font-bold text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#333333] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY US SECTION */}
      <section className="bg-[#f2f2f2] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111111] mb-3">
              Why us
            </h2>
            <p className="text-[14px] text-[#333333] leading-relaxed">
              We are leading consulting firm with two-decades experience in agro and food processing, food chemicals, food services, packaging and allied sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Box 1 */}
            <div className="bg-white rounded-md border border-gray-200 px-5 py-4 flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#2e7d32] border-r border-gray-200 pr-4">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0-6 6c0 2.5 1.2 4.3 2 5.3.4.5.7 1.1.8 1.7h6.4c.1-.6.4-1.2.8-1.7.8-1 2-2.8 2-5.3a6 6 0 0 0-6-6Z" />
                  <path d="M9.5 19h5M10 21.5h4" />
                  <circle cx="12" cy="9" r="2" />
                </svg>
              </div>
              <p className="text-[14px] text-[#222222] leading-snug">
                <strong className="font-bold">Quick understanding</strong> of user requirements
                <br />
                the stated brief
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-white rounded-md border border-gray-200 px-5 py-4 flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#2e7d32] border-r border-gray-200 pr-4">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="7" r="3" />
                  <path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                  <path d="m18 5 1.5 1.5M5.5 6.5 7 5M19 10h2M3 10h2" />
                </svg>
              </div>
              <p className="text-[14px] text-[#222222] leading-snug">
                Good understanding on <strong className="font-bold">process unit</strong>
                <br />
                <strong className="font-bold">operations, safety</strong> is basic by default
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-white rounded-md border border-gray-200 px-5 py-4 flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#2e7d32] border-r border-gray-200 pr-4">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 3v4M8 5l2 2M16 5l-2 2" />
                  <path d="M3 16h6l3 2h6a2 2 0 0 1 0 4H7l-4-2v-4Z" />
                  <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                </svg>
              </div>
              <p className="text-[14px] text-[#222222] leading-snug">
                <strong className="font-bold">Value addition</strong> by previous knowledge
                <br />
                and experience to suit your needs.
              </p>
            </div>

            {/* Box 4 */}
            <div className="bg-white rounded-md border border-gray-200 px-5 py-4 flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#2e7d32] border-r border-gray-200 pr-4">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  <path d="m10.3 12 1.2 1.2 2.2-2.4" />
                </svg>
              </div>
              <p className="text-[14px] text-[#222222] leading-snug">
                Good exposure towards <strong className="font-bold">regulatory</strong>
                <br />
                <strong className="font-bold">standards and statutory requirements.</strong>
              </p>
            </div>

            {/* Box 5 */}
            <div className="bg-white rounded-md border border-gray-200 px-5 py-4 flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#2e7d32] border-r border-gray-200 pr-4">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="8" r="2.5" />
                  <circle cx="6" cy="10" r="2" />
                  <circle cx="18" cy="10" r="2" />
                  <path d="M8.5 19v-2a3.5 3.5 0 0 1 7 0v2" />
                  <path d="M3 19v-1.5A2.5 2.5 0 0 1 5.5 15H7" />
                  <path d="M21 19v-1.5A2.5 2.5 0 0 0 18.5 15H17" />
                </svg>
              </div>
              <p className="text-[14px] text-[#222222] leading-snug">
                A team of <strong className="font-bold">experienced engineers of</strong>
                <br />
                <strong className="font-bold">various disciplines under one roof.</strong>
              </p>
            </div>

            {/* Box 6 */}
            <div className="bg-white rounded-md border border-gray-200 px-5 py-4 flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#2e7d32] border-r border-gray-200 pr-4">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="7" cy="7" r="2.5" />
                  <circle cx="17" cy="15" r="2.5" />
                  <path d="M4 15v-1a3 3 0 0 1 6 0v1" />
                  <path d="M14 21v-1a3 3 0 0 1 6 0v1" />
                  <path d="M11 7h5v4" />
                  <path d="M13 15H8v-2" />
                </svg>
              </div>
              <p className="text-[14px] text-[#222222] leading-snug">
                <strong className="font-bold">Better coordination</strong> among inter
                <br />
                disciplines
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTORS WORKED FOR SECTION */}
      <section className="bg-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[960px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#111111] mb-2">
              Sectors Worked for
            </h2>
            <p className="text-[13px] text-[#333333]">
              Undertaken various assignments in following sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Column: Manufacturing */}
            <div className="md:col-span-4 space-y-4">
              <div className="text-[#111111]">
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 21h18M5 21V9l4 3V9l4 3V9l6 3v9" />
                  <path d="M8 21v-4h3v4" />
                  <path d="M15 9V5h2v4" />
                </svg>
              </div>
              <h3 className="text-[16px] font-bold text-[#111111]">
                Manufacturing
              </h3>
              <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                <li>Biscuits / Confectionery</li>
                <li>Dairies</li>
                <li>Sugar / Tea</li>
                <li>Spices / Seasonings</li>
                <li>Meat / Poultry</li>
                <li>Retort, Frozen RTS</li>
                <li>Food Ingredients</li>
                <li>Beverages – Fruits / CSDs</li>
                <li>Milling – Wheat / Besan / Rice</li>
              </ul>
            </div>

            {/* Right 2 Columns with Horizontal Divider */}
            <div className="md:col-span-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Pharmaceuticals */}
                <div className="space-y-3">
                  <div className="text-[#111111]">
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M9 3h6M10 3v5l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
                      <path d="M7.5 14h9" />
                    </svg>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#111111]">
                    Pharmaceuticals
                  </h3>
                  <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                    <li>API, bulk drugs</li>
                    <li>Chemicals</li>
                    <li>Solvent distillation</li>
                  </ul>
                </div>

                {/* Warehousing */}
                <div className="space-y-3">
                  <div className="text-[#111111]">
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M3 10L12 4l9 6v10H3V10Z" />
                      <path d="M7 20v-7h10v7" />
                      <path d="M9 16h6M9 18.5h6" />
                    </svg>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#111111]">
                    Warehousing
                  </h3>
                  <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                    <li>Warehousing</li>
                    <li>Cold storage</li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#c4cfa1]" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Packaging */}
                <div className="space-y-3">
                  <div className="text-[#111111]">
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 3 4 7l8 4 8-4-8-4Z" />
                      <path d="M4 7v10l8 4 8-4V7" />
                      <path d="M12 11v10" />
                    </svg>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#111111]">
                    Packaging
                  </h3>
                  <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                    <li>Paper</li>
                    <li>Plastic</li>
                  </ul>
                </div>

                {/* Food Services */}
                <div className="space-y-3">
                  <div className="text-[#111111]">
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M4 15h16a2 2 0 0 1 0 4H4a2 2 0 0 1 0-4Z" />
                      <path d="M6 15a6 6 0 0 1 12 0" />
                      <path d="M12 6v3M9 7l1 2M15 7l-1 2" />
                    </svg>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#111111]">
                    Food Services
                  </h3>
                  <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                    <li>Hotel / Restaurants</li>
                    <li>Cafeterias</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PAN INDIA MULTI SECTOR PRESENCE SECTION */}
      <section className="bg-[#f2f2f2] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-2xl sm:text-[28px] font-bold text-[#111111] text-center mb-10">
            Pan India Multi Sector Presence
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Box: Food Manufacturing */}
            <div className="lg:col-span-3 bg-white border border-gray-200 p-6 shadow-xs">
              <h3 className="text-[14px] font-bold text-[#111111] mb-3">
                Food manufacturing
              </h3>
              <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                <li>Biscuits / Confectionery</li>
                <li>Milk and milk products</li>
                <li>Indian sweets savories</li>
                <li>RTS - Retort, Frozen</li>
                <li>Bakery</li>
                <li>RTC – mixes, Pastes</li>
                <li>Pickles / Chutneys</li>
                <li>Spices / Seasonings</li>
                <li>Meat / Poultry</li>
                <li>Food Ingredients Sugar</li>
                <li>Beverages – Fruit / CSDs</li>
                <li>Milling – Wheat / Rice</li>
              </ul>
            </div>

            {/* Center: Pan India Map */}
            <div className="lg:col-span-6">
              <IndiaPresenceMap />
            </div>

            {/* Right Box: Chemical / Pharma, Packaging, Food Services */}
            <div className="lg:col-span-3 bg-white border border-gray-200 p-6 shadow-xs space-y-5">
              <div>
                <h3 className="text-[14px] font-bold text-[#111111] mb-2.5">
                  Chemical / Pharma
                </h3>
                <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                  <li>API bulk drugs</li>
                  <li>Ayurveda</li>
                  <li>BioTech/ Natural Extracts</li>
                  <li>Inorganic / Agro Chemicals</li>
                  <li>Cosmetics</li>
                </ul>
              </div>

              <div>
                <h3 className="text-[14px] font-bold text-[#111111] mb-2.5">
                  Packaging
                </h3>
                <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                  <li>laminates / Paper</li>
                  <li>Warehousing</li>
                  <li>Cold storage</li>
                </ul>
              </div>

              <div>
                <h3 className="text-[14px] font-bold text-[#111111] mb-2.5">
                  Food Services
                </h3>
                <ul className="space-y-1.5 text-[13px] text-[#222222] pl-4 list-disc">
                  <li>Restaurants / Cafeterias</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
