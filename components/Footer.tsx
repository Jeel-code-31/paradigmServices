import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#595959] text-white">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Column 1: Header Logo & Overview */}
        <div className="md:col-span-4 space-y-4">
          <div>
            <Image
              src="/Logo.png"
              alt="Paradigm Managing Quality"
              width={240}
              height={80}
              className="h-16 sm:h-20 w-auto object-contain"
            />
          </div>
          <p className="text-[12px] sm:text-[13px] leading-relaxed text-[#d9d9d9] max-w-xs">
            We provide consulting services right from understanding market opportunities,
            developing products and processes, setting up the plant infrastructure,
            deploying food safety practices &amp; improvising business operations.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="md:col-span-2">
          <h3 className="text-[14px] font-bold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-[13px] text-[#cccccc] m-0 p-0 list-none">
            <li><a href="#" className="text-[#cccccc] hover:text-white no-underline">About</a></li>
            <li><a href="#" className="text-[#cccccc] hover:text-white no-underline">Career</a></li>
            <li><a href="#" className="text-[#cccccc] hover:text-white no-underline">Services</a></li>
            <li><a href="#" className="text-[#cccccc] hover:text-white no-underline">Our Team</a></li>
          </ul>
        </div>

        {/* Column 3: Social */}
        <div className="md:col-span-2">
          <h3 className="text-[14px] font-bold text-white mb-4">Social</h3>
          <ul className="space-y-2.5 m-0 p-0 list-none">
            {/* LinkedIn */}
            <li>
              <a href="#" aria-label="LinkedIn" className="inline-flex w-6 h-6 rounded-full bg-white text-[#595959] items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
            </li>
            {/* Facebook */}
            <li>
              <a href="#" aria-label="Facebook" className="inline-flex w-6 h-6 rounded-full bg-white text-[#595959] items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
                </svg>
              </a>
            </li>
            {/* Instagram */}
            <li>
              <a href="#" aria-label="Instagram" className="inline-flex w-6 h-6 rounded-full bg-white text-[#595959] items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </li>
            {/* X / Twitter */}
            <li>
              <a href="#" aria-label="Twitter" className="inline-flex w-6 h-6 rounded-full bg-white text-[#595959] items-center justify-center">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
            </li>
            {/* YouTube */}
            <li>
              <a href="#" aria-label="YouTube" className="inline-flex w-6 h-6 rounded-full bg-white text-[#595959] items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Us */}
        <div className="md:col-span-4">
          <h3 className="text-[14px] font-bold text-white mb-4">Contact Us</h3>
          <div className="text-[13px] text-[#d9d9d9] leading-relaxed space-y-1">
            <p className="font-semibold text-white">Paradigm Services Pvt. Ltd.</p>
            <p>307, Center Point, Andheri-Kurla</p>
            <p>Road, Andheri East</p>
            <p>Mumbai 400059, India</p>
            <p className="pt-1">+91 (0)22 2839 5651</p>
            <p>+91 (0)22 2839 5652</p>
            <p>
              <a href="#" className="text-[#d9d9d9] hover:text-white no-underline">
                office@paradigm.co.in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#444444] py-4 px-6 text-center">
        <p className="text-[12px] text-[#e0e0e0] m-0">
          Copyright: &copy; 2023 Paradigm Services Pvt Ltd | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
