import { useMemo, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowRight, Check, ChevronDown, MapPin, SlidersHorizontal, X } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { submitContactInquiry } from "@/lib/contact";

type Region = "All regions" | "Europe" | "Asia" | "Africa" | "Americas";

const entries = [
  {
    region: "Europe" as Region,
    place: "Amalfi Coast, Italy",
    image: "/images/tsai-gallery-amalfi.jpg",
    season: "May — September",
    text: "Slow mornings above the Tyrrhenian Sea, with a private boat day and the trattoria tables locals actually return to.",
    accent: "bg-[#f7dfcf]",
  },
  {
    region: "Asia" as Region,
    place: "Kyoto, Japan",
    image: "/images/tsai-gallery-kyoto.jpg",
    season: "October — November",
    text: "Temple bells, tea in a machiya townhouse, and a gentle route through Kyoto that leaves room for getting lost.",
    accent: "bg-[#dfe8e2]",
  },
  {
    region: "Africa" as Region,
    place: "Serengeti, Tanzania",
    image: "/images/tsai-gallery-serengeti.jpg",
    season: "June — October",
    text: "A private guide, dawn drives, and a camp chosen for its sense of place — not its distance from the next camp.",
    accent: "bg-[#f1ddca]",
  },
  {
    region: "Americas" as Region,
    place: "Patagonia, Chile",
    image: "/images/tsai-gallery-patagonia.jpg",
    season: "November — March",
    text: "Wind-carved trails, glacier-blue water, and a well-earned glass of wine at a lodge that feels wonderfully remote.",
    accent: "bg-[#dce5eb]",
  },
];

const filters: Region[] = ["All regions", "Europe", "Asia", "Africa", "Americas"];

export default function GalleryPage() {
  const [active, setActive] = useState<Region>("All regions");
  const [requestOpen, setRequestOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const visible = useMemo(
    () => (active === "All regions" ? entries : entries.filter((entry) => entry.region === active)),
    [active],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    try {
      await submitContactInquiry({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        destination: String(formData.get("destination") ?? ""),
        message: "Visitor requested a curated trip inspired by the journey journal.",
        source: "Gallery page",
      });
      setSubmitted(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong. Please try again shortly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <AppLayout>
      <section id="gallery" className="relative overflow-hidden border-b border-[#092544]/10 bg-[#f8f6f1]">
        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border-[1px] border-[#f26430]/20" />
        <div className="absolute right-20 top-24 hidden h-32 w-32 rounded-full border border-[#092544]/10 lg:block" />
        <div className="mx-auto max-w-[1180px] px-6 pb-14 pt-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="grid items-end gap-12 lg:grid-cols-[1fr_0.74fr]">
            <div className="animate-[fadeIn_.7s_ease-out_both]">
              <div className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#f26430]">
                <span className="h-px w-9 bg-[#f26430]" />
                The journey journal
              </div>
              <h1 className="max-w-[680px] font-['Playfair_Display'] text-5xl leading-[.98] tracking-[-0.04em] text-[#092544] sm:text-6xl lg:text-[78px]">
                Places worth
                <br />
                <span className="text-[#f26430]">taking your time.</span>
              </h1>
            </div>
            <div className="max-w-[390px] pb-1 lg:justify-self-end">
              <p className="text-sm leading-7 text-[#092544]/65">
                A small collection of places we return to in our minds — and the details that turn a destination into your trip.
              </p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#092544] transition-colors hover:text-[#f26430]">
                Start with an idea <ArrowRight size={15} />
              </Link>
            </div>
          </div>
          <div className="mt-14 flex flex-col gap-5 border-t border-[#092544]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#092544]/48">
              <SlidersHorizontal size={14} />
              Filter the journal
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActive(filter)}
                  className={`rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.13em] transition-all duration-300 ${
                    active === filter
                      ? "border-[#092544] bg-[#092544] text-[#f8f6f1]"
                      : "border-[#092544]/18 text-[#092544]/62 hover:border-[#f26430] hover:text-[#f26430]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {visible.map((entry, index) => (
            <article
              key={entry.place}
              className={`group ${index === 0 && visible.length > 2 ? "sm:col-span-2 lg:grid lg:grid-cols-[1.35fr_0.65fr] lg:gap-7" : ""}`}
            >
              <div className={`relative overflow-hidden ${entry.accent} ${index === 0 && visible.length > 2 ? "h-[360px] lg:h-[425px]" : "h-[285px]"} `}>
                <img
                  src={entry.image}
                  alt={entry.place}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092544]/58 via-transparent to-transparent opacity-70" />
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[#f8f6f1]/92 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#092544]">
                  <MapPin size={12} className="text-[#f26430]" />
                  {entry.region}
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#f8f6f1]">
                  <div>
                    <p className="font-['Playfair_Display'] text-3xl leading-none">{entry.place}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-white/72">{entry.season}</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 transition duration-300 group-hover:border-[#f26430] group-hover:bg-[#f26430]">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
              <div className="flex justify-between gap-5 border-b border-[#092544]/12 py-5 lg:py-6">
                <p className="max-w-[460px] text-sm leading-6 text-[#092544]/66">{entry.text}</p>
                <span className="hidden self-start text-[10px] font-bold uppercase tracking-[0.14em] text-[#f26430] sm:block">0{index + 1}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-[#092544] px-6 py-14 text-[#f8f6f1] lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#f7a27f]">From inspiration to itinerary</p>
            <h2 className="max-w-[680px] font-['Playfair_Display'] text-4xl leading-[1.04] sm:text-5xl">
              Your next chapter is somewhere out there.
            </h2>
            <p className="mt-5 max-w-[540px] text-sm leading-7 text-white/58">
               Tell us what you want to feel, see, and remember. We’ll come back with a considered route, clear next steps, and no guesswork.
            </p>
          </div>
          <button
            type="button"
             onClick={() => { setRequestOpen(true); setSubmitted(false); setError(""); }}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f26430] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.15em] text-white shadow-[0_12px_30px_rgba(242,100,48,.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#ff7741]"
          >
            Request a curated trip <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {requestOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#092544]/60 p-5 backdrop-blur-sm">
          <div className="relative w-full max-w-[480px] bg-[#f8f6f1] p-7 text-[#092544] shadow-2xl sm:p-10">
            <button type="button" onClick={() => setRequestOpen(false)} className="absolute right-5 top-5 rounded-full p-2 transition hover:bg-[#092544]/8" aria-label="Close request form">
              <X size={18} />
            </button>
            {!submitted ? (
              <>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f26430]">A good place to begin</p>
                <h3 className="mt-3 font-['Playfair_Display'] text-4xl">Tell us where your mind is wandering.</h3>
                <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
                  <input required name="name" placeholder="Your name" className="w-full border-b border-[#092544]/20 bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#092544]/40 focus:border-[#f26430]" />
                  <input required name="email" type="email" placeholder="Email address" className="w-full border-b border-[#092544]/20 bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#092544]/40 focus:border-[#f26430]" />
                  <div className="relative">
                    <select required name="destination" defaultValue="" className="w-full appearance-none border-b border-[#092544]/20 bg-transparent px-1 py-3 text-sm text-[#092544]/70 outline-none focus:border-[#f26430]">
                      <option value="">Where are you thinking about?</option>
                      {filters.slice(1).map((filter) => <option key={filter}>{filter}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-1 top-3" size={16} />
                  </div>
                  {error && <p role="alert" className="text-sm text-[#b53f1d]">{error}</p>}
                  <button type="submit" disabled={sending} className="mt-4 flex w-full items-center justify-center gap-2 bg-[#092544] px-5 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#f26430] disabled:cursor-wait disabled:opacity-60">
                    {sending ? "Sending..." : "Send my starting point"} <ArrowRight size={15} />
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dfe8e2] text-[#092544]"><Check size={24} /></div>
                <h3 className="mt-5 font-['Playfair_Display'] text-4xl">We’ll be in touch.</h3>
                <p className="mt-3 text-sm leading-6 text-[#092544]/62">Your first step is safely with us. Expect a thoughtful note within one business day.</p>
                <button type="button" onClick={() => setRequestOpen(false)} className="mt-7 text-[10px] font-bold uppercase tracking-[0.17em] text-[#f26430]">Close window</button>
              </div>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}