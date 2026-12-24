import Image from "next/image";
import Link from "next/link";

const navItems = [
  { name: "About Us", href: "/about-us" },
  { name: "Why Us", href: "/why-us" },
  { name: "What We Do", href: "/our-service" },
  { name: "Our Work", href: "/our-work" },
  { name: "Clientele", href: "/clientele" },
  { name: "Career", href: "/career" },
  { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Paradigm Header Logo */}
        <Link href="/" className="shrink-0 inline-block">
          <Image
            src="/Logo.png"
            alt="Paradigm Managing Quality"
            width={220}
            height={72}
            priority
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </Link>

        {/* Right: Navigation Items & Brochure Button */}
        <nav aria-label="Primary Navigation" className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-7 ml-auto">
          <ul className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-7 m-0 p-0 list-none">
            {navItems.map((item) => (
              <li key={item.href} className="text-[13px] sm:text-[14px] font-semibold text-[#1a1a1a] whitespace-nowrap">
                <Link href={item.href} className="text-[#1a1a1a] no-underline hover:text-[#009933]">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <span className="inline-block bg-[#009933] text-white text-[13px] sm:text-[14px] font-semibold px-5 py-2 rounded-md whitespace-nowrap select-none">
            Brochure
          </span>
        </nav>
      </div>
    </header>
  );
}
