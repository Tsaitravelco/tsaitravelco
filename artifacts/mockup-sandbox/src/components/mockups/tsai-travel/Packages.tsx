import { useMemo, useState } from "react";
import { AppLayout } from "./_shared/AppLayout";
import { ArrowRight, Check, ChevronDown, Compass, MessageCircle, SlidersHorizontal, X } from "lucide-react";

type PackageCategory = "All" | "International Tours" | "Family Vacation Packages" | "Honeymoon Trips" | "Group Travel Plans";

const packages = [
  {
    category: "International Tours" as const,
    eyebrow: "Many places / one seamless story",
    title: "International Tours",
    destinations: "Africa · Asia · Europe · The Americas",
    type: "Multi-country discovery",
    price: "$3,250",
    duration: "10–14 days",
    image: "/__mockup/images/tsai-africa.jpg",
    details: ["Multi-country itineraries shaped around your pace", "Culturally informed local experiences", "Stays, transfers and reservations coordinated"],
    accent: "from-[#d66c3e] to-[#7d3e2e]",
  },
  {
    category: "Family Vacation Packages" as const,
    eyebrow: "Easy days / more time together",
    title: "Family Vacation Packages",
    destinations: "Flexible stays · Easy transfers · Room to play",
    type: "Comfort & connection",
    price: "$2,180",
    duration: "7–10 days",
    image: "/__mockup/images/tsai-north-america.jpg",
    details: ["Age-friendly pacing with space for everyone", "Comfortable stays and simple transport", "Activities balanced for shared memories and downtime"],
    accent: "from-[#c57258] to-[#6a3e52]",
  },
  {
    category: "Honeymoon Trips" as const,
    eyebrow: "Slow mornings / just the two of you",
    title: "Honeymoon Trips",
    destinations: "Private escapes · Beautiful stays · Golden hours",
    type: "Romance & renewal",
    price: "$3,980",
    duration: "8–12 days",
    image: "/__mockup/images/tsai-europe.jpg",
    details: ["Beautiful stays chosen for comfort and privacy", "Romantic experiences with room to linger", "Thoughtful touches for a once-in-a-lifetime journey"],
    accent: "from-[#3c7890] to-[#1d405c]",
  },
  {
    category: "Group Travel Plans" as const,
    eyebrow: "Shared journeys / smoother logistics",
    title: "Group Travel Plans",
    destinations: "Friends · Family reunions · Celebrations",
    type: "Together, better",
    price: "$1,890",
    duration: "6–10 days",
    image: "/__mockup/images/tsai-asia.jpg",
    details: ["One clear plan that works for the whole group", "Flexible options for different interests and needs", "Bookings and on-the-ground support kept beautifully simple"],
    accent: "from-[#71836e] to-[#213f4c]",
  },
];

export function Packages() {
  const [category, setCategory] = useState<PackageCategory>("All");
  const [openPackage, setOpenPackage] = useState<string | null>(null);
  const [inquiry, setInquiry] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const visiblePackages = useMemo(
    () => category === "All" ? packages : packages.filter((item) => item.category === category),
    [category],
  );

  function sendInquiry() {
    setSent(true);
  }

  return (
    <AppLayout active="Packages">
      <section id="packages" className="relative overflow-hidden border-b border-[#092544]/10 bg-[#f8f6f1]">
        <div className="absolute -right-28 -top-24 h-72 w-72 rounded-full border-[1px] border-[#f26430]/15" />
        <div className="absolute right-0 top-10 hidden h-48 w-48 rounded-full border border-[#092544]/10 md:block" />
        <div className="mx-auto max-w-[1180px] px-6 pb-10 pt-14 lg:px-8 lg:pb-12 lg:pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#f26430]">
                <span className="h-px w-8 bg-[#f26430]" /> A package for every kind of journey
              </div>
              <h1 className="max-w-3xl font-['Playfair_Display'] text-5xl leading-[0.98] tracking-[-0.045em] text-[#092544] sm:text-6xl lg:text-[76px]">
                Go somewhere<br /><span className="text-[#f26430]">worth remembering.</span>
              </h1>
            </div>
            <div className="max-w-md lg:pb-2">
              <p className="text-lg leading-7 text-[#092544]/72">
                 Choose the kind of journey you&apos;re planning, then let us shape the details around your people, pace, and priorities.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#092544]/55">
                <span>500+ successful trips</span><span>99% happy travelers</span><span>50+ destinations</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-6 pb-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
             <div className="flex items-center gap-2 text-xs font-semibold text-[#092544]/60">
             <SlidersHorizontal size={15} className="text-[#f26430]" /> Browse by package
          </div>
           <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter package categories">
             {(["All", "International Tours", "Family Vacation Packages", "Honeymoon Trips", "Group Travel Plans"] as PackageCategory[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                 aria-selected={category === item}
                 onClick={() => setCategory(item)}
                 className={`whitespace-nowrap rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5 ${category === item ? "border-[#092544] bg-[#092544] text-[#f8f6f1]" : "border-[#092544]/15 bg-transparent text-[#092544]/65 hover:border-[#f26430] hover:text-[#f26430]"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-8 lg:px-8 lg:py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {visiblePackages.map((item, index) => {
            const isOpen = openPackage === item.title;
            return (
              <article key={item.title} className="group overflow-hidden rounded-[2px] border border-[#092544]/12 bg-[#fbfaf7] shadow-[0_12px_35px_rgba(9,37,68,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(9,37,68,0.12)]">
                <div className="relative h-52 overflow-hidden sm:h-60">
                  <img src={item.image} alt={`${item.title} travel experience`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-25 mix-blend-multiply`} />
                   <div className="absolute left-5 top-5 rounded-full bg-[#f8f6f1]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#092544]">{item.category}</div>
                  <div className="absolute bottom-5 left-5 text-white drop-shadow-md">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">{item.eyebrow}</p>
                    <h2 className="mt-1 font-['Playfair_Display'] text-3xl tracking-[-0.03em]">{item.title}</h2>
                  </div>
                  <span className="absolute bottom-5 right-5 rounded-full bg-[#f26430] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white">0{index + 1}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#092544]">{item.destinations}</p>
                      <p className="mt-1 text-xs text-[#092544]/55">{item.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#092544]/45">From</p>
                      <p className="mt-0.5 font-['DM_Sans'] text-xl font-bold text-[#092544]">{item.price}</p>
                    </div>
                  </div>
                  <div className="my-5 flex items-center gap-5 border-y border-[#092544]/10 py-3 text-[11px] font-semibold text-[#092544]/62">
                    <span className="flex items-center gap-2"><Compass size={14} className="text-[#f26430]" /> {item.duration}</span>
                    <span className="h-3 w-px bg-[#092544]/15" />
                       <span>Designed around you</span>
                  </div>
                  <div className={`${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"} grid transition-all duration-300`}>
                    <div className="overflow-hidden">
                      <ul className="mb-5 space-y-2 border-l-2 border-[#f26430]/45 pl-4 text-xs leading-5 text-[#092544]/70">
                        {item.details.map((detail) => <li key={detail} className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-[#f26430]" />{detail}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <button type="button" onClick={() => setOpenPackage(isOpen ? null : item.title)} className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#092544]/62 transition-colors hover:text-[#f26430]">
                       {isOpen ? "Hide details" : "See what&apos;s included"} <ChevronDown size={14} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <button type="button" onClick={() => { setInquiry(item.title); setSent(false); }} className="inline-flex items-center gap-2 rounded-full bg-[#092544] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f8f6f1] transition-colors hover:bg-[#f26430]">
                       Customize package <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-l-2 border-[#f26430] bg-[#f0ede5] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="text-sm font-bold text-[#092544]">Every package is a conversation starter.</p>
            <p className="mt-1 text-xs leading-5 text-[#092544]/65">Change the pace, add a few days, swap the style of stay — our planners shape it around you.</p>
          </div>
          <a href="#contact" className="inline-flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f26430] hover:text-[#092544]">Plan from scratch <ArrowRight size={14} /></a>
        </div>
      </section>

      {inquiry && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#092544]/35 p-4 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-[2px] bg-[#f8f6f1] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f26430]">A good first step</p><h3 className="mt-2 font-['Playfair_Display'] text-3xl text-[#092544]">Let&apos;s shape {inquiry}.</h3></div>
              <button type="button" onClick={() => setInquiry(null)} className="rounded-full p-2 text-[#092544]/55 transition-colors hover:bg-[#092544]/8 hover:text-[#092544]" aria-label="Close inquiry"><X size={18} /></button>
            </div>
            {sent ? (
              <div className="mt-7 rounded-sm bg-[#e8eee8] p-5 text-sm leading-6 text-[#092544]"><Check className="mb-2 text-[#f26430]" />Thank you — a travel editor will be in touch within one business day.</div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); sendInquiry(); }}>
                <input required placeholder="Your name" className="w-full border-b border-[#092544]/20 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#092544]/38 focus:border-[#f26430]" />
                <input required type="email" placeholder="Email address" className="w-full border-b border-[#092544]/20 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#092544]/38 focus:border-[#f26430]" />
                <textarea placeholder="What would make this trip feel like yours?" rows={3} className="w-full resize-none border-b border-[#092544]/20 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#092544]/38 focus:border-[#f26430]" />
                <button type="submit" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f26430] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-transform hover:-translate-y-0.5">Ask a travel editor <MessageCircle size={14} /></button>
              </form>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}