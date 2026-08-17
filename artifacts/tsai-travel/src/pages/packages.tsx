import { useMemo, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/AppLayout";
import { ArrowRight, Check, Compass, MessageCircle, SlidersHorizontal, X } from "lucide-react";
import { submitContactInquiry } from "@/lib/contact";

type PackageCategory = "All" | "Planning support" | "Concierge support" | "Travel companion" | "Events & places";

const packages = [
  {
    category: "Planning support" as const,
    eyebrow: "Independent travel / thoughtful preparation",
    title: "Essential Travel Package",
    service: "Itinerary design",
    description: "The Basic Itinerary Package is created for travellers who require an expertly designed itinerary without any booking assistance. This package includes a three to seven day customised itinerary that outlines cultural expectations, safety guidance, neighbourhood assessments, medical and embassy information, and personalised recommendations for restaurants, sightseeing, and activities. It allows the client to travel independently with confidence and clarity.",
    image: "/images/tsai-home-hero.jpg",
    accent: "from-[#d66c3e] to-[#7d3e2e]",
  },
  {
    category: "Concierge support" as const,
    eyebrow: "Itinerary / bookings / pre-departure",
    title: "Complete Concierge Package",
    service: "Full trip coordination",
    description: "The Standard Concierge Package is suited to clients who want both an itinerary and help with booking essential elements of their trip. This package includes full itinerary design as well as coordination for accommodation, transport, and selected activities where available. It also includes budget planning and pre-departure support to ensure the trip is organised, smooth, and stress-free.",
    image: "/images/tsai-africa.jpg",
    accent: "from-[#c57258] to-[#6a3e52]",
  },
  {
    category: "Concierge support" as const,
    eyebrow: "Continuous support / before and during travel",
    title: "Signature Concierge Package",
    service: "Premium trip support",
    description: "The Premium Concierge Package is a comprehensive service designed for travellers who want continuous support before and during their trip. In addition to itinerary curation and booking assistance, clients receive real-time messaging support for the duration of their travel, help with unexpected changes, and restaurant reservations where possible. Daily check-ins are provided to ensure continuous reassurance and guidance throughout the trip.",
    image: "/images/tsai-asia.jpg",
    accent: "from-[#3c7890] to-[#1d405c]",
  },
  {
    category: "Travel companion" as const,
    eyebrow: "Reassurance / organisation / companionship",
    title: "Travel Buddy Package",
    service: "Travel Buddy support",
    description: "For clients who would like someone from Tsai Travel Co to travel with them, the Travel Buddy Package provides one-on-one travel support throughout the trip. Tsai will travel alongside you and assist with navigating airports and destinations, getting around unfamiliar places, staying on schedule with your itinerary, coordinating daily activities and handling practical travel arrangements along the way. Whether you’re travelling solo or simply prefer having an experienced travel professional with you, the Travel Buddy service is designed to make your journey smoother, more organised and enjoyable. The client is responsible for covering the travel expenses associated with the Travel Buddy, including flights and accommodation.",
    image: "/images/tsai-europe.jpg",
    accent: "from-[#71836e] to-[#213f4c]",
  },
  {
    category: "Events & places" as const,
    eyebrow: "Concerts / sport / theatre / exhibitions",
    title: "Event and Experience Package",
    service: "Event travel planning",
    description: "This package is ideal for travellers attending concerts, sports events, theatre productions, exhibitions, or other special events. Tsai Travel researches ticket options, recommends suitable seating areas, identifies convenient accommodation options near the event venue, and plans safe and efficient transport routes. In addition to planning around the main event, Tsai Travel can also help clients discover and plan local tourism experiences, including sightseeing, attractions, cultural experiences, dining and other activities that allow them to make the most of their time at the destination.",
    image: "/images/tsai-gallery-kyoto.jpg",
    accent: "from-[#6a3e52] to-[#251c39]",
  },
];

export default function PackagesPage() {
  const [category, setCategory] = useState<PackageCategory>("All");
  const [inquiry, setInquiry] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const visiblePackages = useMemo(
    () => category === "All" ? packages : packages.filter((item) => item.category === category),
    [category],
  );

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    try {
      await submitContactInquiry({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        message: String(formData.get("message") ?? ""),
        packageName: inquiry ?? undefined,
        source: "Packages page",
      });
      setSent(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong. Please try again shortly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <AppLayout>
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
                <span>125+ successful trips</span><span>99% happy travelers</span><span>50+ destinations</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-6 pb-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
             <div className="flex items-center gap-2 text-xs font-semibold text-[#092544]/60">
             <SlidersHorizontal size={15} className="text-[#f26430]" /> Browse by package
          </div>
           <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter package categories">
             {(["All", "Planning support", "Concierge support", "Travel companion", "Events & places"] as PackageCategory[]).map((item) => (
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
          {visiblePackages.map((item, index) => (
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
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#f26430]">
                    <Compass size={14} /> {item.service}
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#092544]/68">{item.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#092544]/10 pt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[#092544]/50">
                    <span className="flex items-center gap-2"><Check size={14} className="text-[#f26430]" /> Custom itinerary</span>
                   <button type="button" onClick={() => { setInquiry(item.title); setSent(false); setError(""); }} className="inline-flex items-center gap-2 rounded-full bg-[#092544] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f8f6f1] transition-colors hover:bg-[#f26430]">
                      Ask about this package <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-l-2 border-[#f26430] bg-[#f0ede5] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="text-sm font-bold text-[#092544]">Every package is a conversation starter.</p>
            <p className="mt-1 text-xs leading-5 text-[#092544]/65">Change the pace, add a few days, swap the style of stay — our planners shape every itinerary around you.</p>
          </div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f26430] hover:text-[#092544]">Plan from scratch <ArrowRight size={14} /></Link>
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
              <form className="mt-6 space-y-4" onSubmit={sendInquiry}>
                <input required name="name" placeholder="Your name" className="w-full border-b border-[#092544]/20 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#092544]/38 focus:border-[#f26430]" />
                <input required name="email" type="email" placeholder="Email address" className="w-full border-b border-[#092544]/20 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#092544]/38 focus:border-[#f26430]" />
                <textarea required name="message" placeholder="What would make this trip feel like yours?" rows={3} className="w-full resize-none border-b border-[#092544]/20 bg-transparent px-0 py-3 text-sm outline-none placeholder:text-[#092544]/38 focus:border-[#f26430]" />
                {error && <p role="alert" className="text-sm text-[#b53f1d]">{error}</p>}
                <button type="submit" disabled={sending} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f26430] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">{sending ? "Sending..." : "Ask a travel editor"} <MessageCircle size={14} /></button>
              </form>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}