import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/AppLayout";
import { submitContactInquiry } from "@/lib/contact";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";

const regions = [
  {
    name: "Africa",
    kicker: "Wild, wide open",
    copy: "Dawn game drives, warm welcomes, and the kind of silence that stays with you.",
    image: "/images/tsai-africa.jpg",
    color: "from-[#b85d37]/10",
  },
  {
    name: "Asia",
    kicker: "A world of contrast",
    copy: "Lantern-lit lanes, ancient rituals, and a table set for one more story.",
    image: "/images/tsai-asia.jpg",
    color: "from-[#e18a41]/10",
  },
  {
    name: "Europe",
    kicker: "The art of lingering",
    copy: "Long lunches, hidden coastlines, and a better pace for seeing it all.",
    image: "/images/tsai-europe.jpg",
    color: "from-[#526e7e]/10",
  },
  {
    name: "North America",
    kicker: "Closer than you think",
    copy: "Big landscapes, small towns, and room to follow the road a little further.",
    image: "/images/tsai-north-america.jpg",
    color: "from-[#092544]/10",
  },
];

const faqs = [
  ["What does custom planning include?", "We listen first, then shape the route, stays, transfers, experiences, and thoughtful extras around how you actually like to travel."],
  ["How far in advance should we reach out?", "For most trips, eight to twelve weeks gives us the best range of options. For peak-season journeys or multi-country trips, earlier is always kinder to the details."],
  ["Will I know what is included?", "Always. We explain what is included, what is optional, and how each part fits your journey before anything is confirmed."],
];

export default function HomePage() {
  const [activeRegion, setActiveRegion] = useState("Africa");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const selected = regions.find((region) => region.name === activeRegion) ?? regions[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    try {
      await submitContactInquiry({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        message: String(formData.get("message") ?? ""),
        source: "Home page",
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
      <section id="home" className="relative overflow-hidden bg-[#092544] text-[#f8f6f1]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(242,100,48,0.2),transparent_30%),linear-gradient(90deg,rgba(9,37,68,0.98)_0%,rgba(9,37,68,0.68)_45%,rgba(9,37,68,0.18)_100%)]" />
        <div className="relative mx-auto grid min-h-[650px] max-w-[1180px] items-end gap-10 px-6 pb-14 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-20">
          <div className="relative z-10 max-w-[620px] animate-[fadeIn_700ms_ease-out]">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#f7a27f]">
              <span className="h-px w-9 bg-[#f26430]" /> Travel with confidence
            </p>
            <h1 className="font-['Playfair_Display'] text-6xl leading-[0.93] tracking-[-0.045em] text-[#fffaf2] sm:text-7xl lg:text-[92px]">
              Explore the
              <span className="block italic text-[#f7a27f]">World Your Way</span>
            </h1>
            <p className="mt-8 max-w-[470px] text-base leading-7 text-white/72 sm:text-lg">
               Curated travel experiences, thoughtful planning, and simple booking — everything you need to plan your next journey with confidence.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f26430] px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition-all hover:-translate-y-1 hover:bg-[#ff7541]">
                Start planning <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/packages" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#f7a27f] hover:text-[#f7a27f]">
                See destinations <ArrowDownRight size={16} />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[270px] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[51%]">
            <img src="/images/tsai-home-hero.jpg" alt="Traveler looking across a sunlit coastline" className="absolute inset-0 h-full w-full object-cover object-center opacity-95 lg:rounded-bl-[100px]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#092544] via-transparent to-transparent lg:from-[#092544]" />
            <div className="absolute bottom-6 right-5 flex items-center gap-3 rounded-full border border-white/20 bg-[#092544]/65 px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] backdrop-blur-md">
              <Compass size={15} className="text-[#f7a27f]" /> Made for your kind of curious
            </div>
          </div>
        </div>
        <div className="relative mx-auto flex max-w-[1180px] items-center gap-8 border-t border-white/15 px-6 py-5 text-[10px] uppercase tracking-[0.18em] text-white/55 lg:px-8">
          <span>Thoughtful itineraries</span><span className="h-1 w-1 rounded-full bg-[#f26430]" /><span>Human support</span><span className="h-1 w-1 rounded-full bg-[#f26430]" /><span>Nothing overlooked</span>
        </div>
      </section>

      <section id="about" className="bg-[#f8f6f1] px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f26430]">The Tsai difference</p>
            <h2 className="mt-5 max-w-[510px] font-['Playfair_Display'] text-4xl leading-tight tracking-[-0.03em] text-[#092544] sm:text-5xl">
              A little less logistics. A lot more living.
            </h2>
          </div>
          <div className="border-l-2 border-[#f26430] pl-6 lg:pl-10">
            <p className="max-w-[580px] text-xl leading-8 text-[#092544]/78">Travel With Confidence — Every Trip Planned With Care and Clarity.</p>
            <p className="mt-5 max-w-[560px] text-sm leading-7 text-[#092544]/58">We are your calm in the details: a trusted editor, a responsive human, and a partner who has already thought about the connections, the pacing, and the small moments that make a journey yours.</p>
          </div>
        </div>
        <div className="mx-auto mt-20 grid max-w-[1180px] grid-cols-1 border-y border-[#092544]/15 sm:grid-cols-3">
          {[["125+", "successful trips", "Built around real people, not packages."], ["99%", "happy travelers", "The measure we care about most."], ["50+", "top destinations", "And still finding new favourites."]].map(([metric, label, copy]) => (
            <div key={label} className="group border-b border-[#092544]/15 px-2 py-8 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
              <p className="font-['Playfair_Display'] text-5xl text-[#f26430] transition-transform group-hover:-translate-y-1">{metric}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-[#092544]">{label}</p>
              <p className="mt-3 text-sm text-[#092544]/55">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="packages" className="bg-[#e9e5dc] px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f26430]">Choose your horizon</p>
              <h2 className="mt-4 font-['Playfair_Display'] text-4xl tracking-[-0.03em] text-[#092544] sm:text-5xl">Where will you go next?</h2>
            </div>
            <p className="max-w-[300px] text-sm leading-6 text-[#092544]/58">Four regions. Infinite ways to feel somewhere new. Start with a spark, and we&apos;ll shape the rest.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {regions.map((region) => (
              <button key={region.name} type="button" onClick={() => setActiveRegion(region.name)} className={`rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-all ${activeRegion === region.name ? "bg-[#092544] text-white" : "border border-[#092544]/20 text-[#092544]/65 hover:border-[#f26430] hover:text-[#f26430]"}`}>
                {region.name}
              </button>
            ))}
          </div>
          <div className="mt-6 grid overflow-hidden rounded-[2px] bg-[#092544] shadow-[0_18px_50px_rgba(9,37,68,0.16)] md:grid-cols-[1.12fr_0.88fr]">
            <div className="relative min-h-[320px]">
              <img src={selected.image} alt={`${selected.name} destination`} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#092544]/85 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f7a27f]">{selected.kicker}</p>
                <h3 className="mt-2 font-['Playfair_Display'] text-4xl">{selected.name}</h3>
              </div>
            </div>
            <div className="flex flex-col justify-between p-8 text-white sm:p-10">
              <div>
                <Sparkles size={22} className="text-[#f26430]" />
                <p className="mt-7 max-w-[350px] font-['Playfair_Display'] text-3xl leading-tight">{selected.copy}</p>
              </div>
              <Link to="/contact" className="mt-12 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#f7a27f] transition-colors hover:text-white">Explore {selected.name} <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-[#f8f6f1] px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f26430]">How it feels</p>
            <h2 className="mt-5 font-['Playfair_Display'] text-4xl leading-tight tracking-[-0.03em] text-[#092544] sm:text-5xl">The best trips have room for the unexpected.</h2>
            <p className="mt-6 max-w-[420px] text-sm leading-7 text-[#092544]/58">We plan the anchors, then leave space for the detours: the bakery you happen upon, the beach with no name, the conversation you didn&apos;t schedule.</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#f26430] hover:text-[#092544]">Tell us your idea <ArrowRight size={15} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <div className="mt-8 overflow-hidden rounded-t-[70px] rounded-br-[4px]"><img src={"/images/tsai-asia.jpg"} alt="Lanterns in Asia" className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-80" /></div>
            <div className="overflow-hidden rounded-bl-[70px] rounded-tr-[4px]"><img src={"/images/tsai-europe.jpg"} alt="European city at dusk" className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-80" /></div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#f1ede5] px-6 py-20 lg:px-8">
        <div className="mx-auto grid max-w-[930px] gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f26430]">Good to know</p><h2 className="mt-4 font-['Playfair_Display'] text-4xl text-[#092544]">A few clear answers.</h2></div>
          <div className="divide-y divide-[#092544]/15 border-y border-[#092544]/15">
            {faqs.map(([question, answer], index) => (
              <div key={question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between py-5 text-left text-sm font-bold text-[#092544]">
                  {question}<ChevronDown size={17} className={`shrink-0 transition-transform ${openFaq === index ? "rotate-180 text-[#f26430]" : ""}`} />
                </button>
                {openFaq === index && <p className="max-w-[600px] pb-5 pr-8 text-sm leading-6 text-[#092544]/58">{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#092544] px-6 py-20 text-white lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f7a27f]">Your turn</p>
            <h2 className="mt-5 max-w-[500px] font-['Playfair_Display'] text-5xl leading-[1.02] tracking-[-0.03em]">Tell us where your mind keeps wandering.</h2>
            <p className="mt-6 max-w-[400px] text-sm leading-7 text-white/62">No polished itinerary required. A place, a feeling, a date on the calendar — that&apos;s enough to begin.</p>
            <div className="mt-10 flex items-center gap-3 text-sm text-white/70"><Mail size={16} className="text-[#f7a27f]" /> hello@tsaitravelco.com</div>
          </div>
          <form onSubmit={handleSubmit} className="rounded-[3px] border border-white/15 bg-white/[0.06] p-6 sm:p-9">
            {sent ? (
              <div className="flex min-h-[270px] flex-col items-center justify-center text-center"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f26430]"><Check size={22} /></div><h3 className="mt-5 font-['Playfair_Display'] text-3xl">We&apos;ll be in touch.</h3><p className="mt-3 max-w-xs text-sm leading-6 text-white/60">Your first step toward somewhere remarkable is safely with us.</p></div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Your name<input required name="name" placeholder="How should we call you?" className="mt-2 w-full border-b border-white/25 bg-transparent px-0 py-3 text-sm font-normal normal-case tracking-normal text-white outline-none placeholder:text-white/35 focus:border-[#f7a27f]" /></label>
                  <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Email address<input required type="email" name="email" placeholder="you@example.com" className="mt-2 w-full border-b border-white/25 bg-transparent px-0 py-3 text-sm font-normal normal-case tracking-normal text-white outline-none placeholder:text-white/35 focus:border-[#f7a27f]" /></label>
                </div>
                <label className="mt-6 block text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">Where are you dreaming of?<textarea required name="message" rows={3} placeholder="Tell us a little about the journey..." className="mt-2 w-full resize-none border-b border-white/25 bg-transparent px-0 py-3 text-sm font-normal normal-case tracking-normal text-white outline-none placeholder:text-white/35 focus:border-[#f7a27f]" /></label>
                {error && <p role="alert" className="mt-5 text-sm text-[#f7a27f]">{error}</p>}
                <button type="submit" disabled={sending} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f26430] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-all hover:-translate-y-1 hover:bg-[#ff7541] disabled:cursor-wait disabled:opacity-60">{sending ? "Sending..." : "Request a custom package"} <Send size={14} /></button>
              </>
            )}
          </form>
        </div>
      </section>
    </AppLayout>
  );
}