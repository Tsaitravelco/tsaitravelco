import { useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Facebook, Instagram, Menu, Music2, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Packages", href: "#packages" },
  { label: "FAQ", href: "#faq" },
];

type AppLayoutProps = {
  children: ReactNode;
  active?: string;
  eyebrow?: string;
  title?: string;
};

export function AppLayout({ children, active = "Home" }: AppLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f6f1] text-[#092544] selection:bg-[#f26430] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#092544]/10 bg-[#f8f6f1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Tsai Travel home">
            <img
              src="/__mockup/images/tsai-travel-logo.png"
              alt="Tsai Travel Co."
              className="h-12 w-12 object-contain"
            />
            <span className="hidden text-[11px] font-bold uppercase leading-[1.15] tracking-[0.2em] text-[#092544] sm:block">
              Tsai
              <br />
              Travel Co.
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`relative py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors hover:text-[#f26430] ${
                  active === item.label ? "text-[#f26430]" : "text-[#092544]/70"
                }`}
              >
                {item.label}
                {active === item.label && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#f26430]" />
                )}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-[#f26430] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_rgba(242,100,48,0.2)] transition-transform hover:-translate-y-0.5 sm:flex"
          >
            Contact us
            <ArrowRight size={14} strokeWidth={2.5} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-full border border-[#092544]/15 p-2.5 text-[#092544] md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#092544]/10 bg-[#f8f6f1] px-6 py-4 md:hidden" aria-label="Mobile">
            <div className="mx-auto flex max-w-[1180px] flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between border-b border-[#092544]/8 py-3 text-xs font-bold uppercase tracking-[0.14em] ${
                    active === item.label ? "text-[#f26430]" : "text-[#092544]/70"
                  }`}
                >
                  {item.label}
                  <ChevronDown size={14} className="-rotate-90" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#f26430] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
              >
                Contact us <ArrowRight size={14} />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="bg-[#092544] px-6 py-14 text-white lg:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[1.35fr_0.7fr_0.7fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/__mockup/images/tsai-travel-logo.png"
                alt=""
                className="h-14 w-14 rounded-full bg-white/95 object-contain"
              />
              <div>
                <p className="font-['DM_Sans'] text-lg font-bold tracking-tight">Tsai Travel Co.</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/55">Curated journeys. Unforgettable memories.</p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/62">
               Thoughtful planning, transparent guidance, and a human touch for every mile ahead.
            </p>
             <div className="mt-7">
               <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f7a27f]">Follow along</p>
               <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/65">
                 <a href="https://www.instagram.com/tsaitravelco?igsh=dzUwd2h5ZG9zaGk5&utm_source=qr" target="_blank" rel="noreferrer" aria-label="Follow Tsai Travel Co. on Instagram" className="inline-flex items-center gap-2 transition-colors hover:text-white"><Instagram size={14} /> Instagram</a>
                 <a href="https://www.tiktok.com/@saitravelco?_r=1&_t=ZS-98lWkoQsScq" target="_blank" rel="noreferrer" aria-label="Follow Tsai Travel Co. on TikTok" className="inline-flex items-center gap-2 transition-colors hover:text-white"><Music2 size={14} /> TikTok</a>
                 <a href="https://facebook.com/share/1br5wUSyiq/?mibextid=wwXlfr" target="_blank" rel="noreferrer" aria-label="Follow Tsai Travel Co. on Facebook" className="inline-flex items-center gap-2 transition-colors hover:text-white"><Facebook size={14} /> Facebook</a>
               </div>
             </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f7a27f]">Explore</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <a href="#packages" className="transition-colors hover:text-white">Travel packages</a>
              <a href="#gallery" className="transition-colors hover:text-white">Journey gallery</a>
              <a href="#faq" className="transition-colors hover:text-white">FAQ</a>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f7a27f]">Company</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <a href="#about" className="transition-colors hover:text-white">About us</a>
              <a href="#contact" className="transition-colors hover:text-white">Contact us</a>
              <a href="#contact" className="transition-colors hover:text-white">Custom planning</a>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f7a27f]">Start planning</p>
            <p className="mt-4 text-sm leading-6 text-white/65">Tell us where you want to go. We&apos;ll take care of the details.</p>
            <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-white hover:text-[#f7a27f]">
              Request a quote <ArrowRight size={14} />
            </a>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1180px] flex-col justify-between gap-3 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.14em] text-white/35 sm:flex-row">
          <span>© 2026 Tsai Travel Company</span>
          <span>Travel with confidence</span>
        </div>
      </footer>
    </div>
  );
}