"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface NavSubItem {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href?: string;
  children?: NavSubItem[];
}

const navItems: NavItem[] = [
  {
    name: "About Us",
    href: "/about-us",
    children: [
      { name: "About Us", href: "/about-us" },
      { name: "Values & Mission", href: "/about-us/value" },
      { name: "Our Team", href: "/about-us/team" },
    ],
  },
  { name: "Why Us", href: "/why-us" },
  {
    name: "What We Do",
    href: "/our-service",
    children: [
      { name: "All Services", href: "/our-service" },
      { name: "Strategy & Technical Advisory", href: "/our-service/technical-advisory" },
      { name: "Factory Design & EPCM Solutions", href: "/our-service/EPCM-solution" },
      { name: "Food Safety, GMP & Regulatory", href: "/our-service/Food-safety" },
      { name: "Food Regulatory & Legal Advisory", href: "/our-service/legal-advisory" },
      { name: "Operational Excellence & Smart Mfg", href: "/our-service/smrt-manufacturing" },
    ],
  },
  { name: "Our Work", href: "/our-work" },
  { name: "Clientele", href: "/clientele" },
  { name: "Career", href: "/career" },
  {
    name: "Resources",
    href: "/articles",
    children: [
      { name: "Articles", href: "/articles" },
      { name: "Event Gallery", href: "/event-gallery" },
      { name: "Food Safety Signages", href: "/food-safety-signages" },
    ],
  },
  { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (name: string) => {
    setOpenSection((prev) => (prev === name ? null : name));
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Paradigm Header Logo */}
        <Link href="/" onClick={() => setIsOpen(false)} className="shrink-0 inline-block">
          <Image
            src="/Logo.png"
            alt="Paradigm Managing Quality"
            width={220}
            height={72}
            priority
            className="h-11 sm:h-14 lg:h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation (Right side, lg+) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-6 ml-auto">
          <ul className="flex items-center gap-4 xl:gap-5 m-0 p-0 list-none">
            {navItems.map((item) => (
              <li key={item.name} className="relative group text-[13px] xl:text-[14px] font-semibold text-[#1a1a1a] whitespace-nowrap">
                {item.children ? (
                  <>
                    <Link
                      href={item.href || "#"}
                      className="inline-flex items-center gap-1 py-2 text-[#1a1a1a] no-underline hover:text-[#009933]"
                    >
                      <span>{item.name}</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </Link>

                    <div className="hidden group-hover:block absolute top-full left-0 pt-1 z-50 min-w-[230px]">
                      <div className="bg-white border border-gray-200 rounded-md shadow-lg py-1.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-2 text-[13px] font-medium text-[#222222] no-underline hover:bg-[#f2f2f2] hover:text-[#009933] whitespace-nowrap"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href || "#"}
                    className="inline-block py-2 text-[#1a1a1a] no-underline hover:text-[#009933]"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <span className="inline-block bg-[#009933] text-white text-[13px] xl:text-[14px] font-semibold px-5 py-2 rounded-md whitespace-nowrap select-none shrink-0">
            Brochure
          </span>
        </nav>

        {/* Mobile / Tablet Right Controls (< lg) */}
        <div className="flex lg:hidden items-center gap-2.5 ml-auto">
          <span className="inline-block bg-[#009933] text-white text-[12px] sm:text-[13px] font-semibold px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-md whitespace-nowrap select-none">
            Brochure
          </span>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="p-2 rounded-md text-[#1a1a1a] border border-gray-200 hover:bg-gray-100 focus:outline-none"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {isOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {isOpen && (
        <nav aria-label="Mobile Navigation" className="lg:hidden bg-white border-t border-gray-200 px-4 sm:px-6 py-3 max-h-[80vh] overflow-y-auto">
          <ul className="flex flex-col m-0 p-0 list-none divide-y divide-gray-100">
            {navItems.map((item) => (
              <li key={item.name}>
                {item.children ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleSection(item.name)}
                      className="w-full flex items-center justify-between py-3 text-[14px] font-semibold text-[#1a1a1a] text-left"
                      aria-expanded={openSection === item.name}
                    >
                      <span>{item.name}</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className={openSection === item.name ? "rotate-180" : ""}
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    {openSection === item.name && (
                      <ul className="pl-4 pb-2 space-y-1 m-0 list-none border-l-2 border-gray-200">
                        {item.children.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setIsOpen(false)}
                              className="block py-2 text-[13px] font-medium text-[#333333] no-underline hover:text-[#009933]"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href || "#"}
                    onClick={() => setIsOpen(false)}
                    className="block py-3 text-[14px] font-semibold text-[#1a1a1a] no-underline hover:text-[#009933]"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
