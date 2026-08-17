import { useState } from "react";
import { Link } from "wouter";
import { Accessibility, ArrowDownRight, ArrowRight, Check, ChevronDown, Compass, Globe2, HeartHandshake, Mail, MapPin, MessageCircle, Plane, ShieldCheck, Sparkles } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";

const values = [
  {
    number: "01",
    title: "We listen before we suggest.",
    copy: "The best itinerary starts with your pace, your people, and the little things you want to remember. We build from there — never from a template.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Clarity is part of the journey.",
     copy: "Every recommendation comes with context, honest guidance, and a plan B. You should know what you are choosing and why it fits.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "The details make the story.",
    copy: "A neighborhood table, a perfectly timed train, a room with the right view. We sweat the small stuff so you can stay present.",
    icon: Sparkles,
  },
];

const faqs = [
  ["Do you plan fully custom trips?", "Yes. We shape each journey around your dates, interests, energy, and comfort — from a thoughtful first draft to the final details."],
  ["How does the planning process begin?", "A relaxed 20-minute conversation. Tell us what has been on your mind, and we will share an honest point of view on where to go next."],
  ["Can you help while we are travelling?", "Every client receives a clear digital itinerary and a direct line to our team for the moments when plans need a human touch."],
];

const travelledRegions = [
  { label: "Africa", places: "South Africa · Ghana · Zambia · Mozambique · Egypt" },
  { label: "Europe", places: "UK · Spain · Italy · Germany · France · Portugal · Turkey · Cyprus · Netherlands" },
  { label: "Asia", places: "Thailand · Indonesia · United Arab Emirates" },
  { label: "Pacific", places: "New Zealand" },
  { label: "The Americas", places: "USA · Mexico · Canada · Dominican Republic · Bahamas · Jamaica" },
];

const builtAround = [
  { title: "Personalised guidance", icon: MessageCircle },
  { title: "Real safety information", icon: ShieldCheck },
  { title: "Cultural understanding", icon: Globe2 },
  { title: "Accessibility and comfort", icon: Accessibility },
  { title: "Reassurance when travelling alone", icon: HeartHandshake },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  return (
    <AppLayout>
      <section id="about" className="relative overflow-hidden border-b border-[#092544]/10 bg-[#f8f6f1]">
        <div className="mx-auto grid min-h-[620px] max-w-[1180px] items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-20">
          <div className="relative z-10 animate-[fadeUp_.7s_ease-out_both]">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#f26430]">
              <span className="h-px w-8 bg-[#f26430]" /> The people behind the passport
            </p>
            <h1 className="max-w-[630px] font-['Playfair_Display'] text-[clamp(3.35rem,7vw,6.5rem)] leading-[.94] tracking-[-.055em] text-[#092544]">
              Travel should feel <em className="text-[#f26430]">like you.</em>
            </h1>
            <p className="mt-8 max-w-[510px] text-[17px] leading-8 text-[#092544]/65">
              Our approach is simple: remarkable trips are made from good questions, clear choices, and care you can feel.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link to="/contact" className="group inline-flex items-center gap-3 rounded-full bg-[#f26430] px-6 py-4 text-[11px] font-bold uppercase tracking-[.16em] text-white shadow-[0_14px_28px_rgba(242,100,48,.2)] transition-all hover:-translate-y-1 hover:bg-[#d95122]">
                Meet your trip planner <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="#approach" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.16em] text-[#092544] transition-colors hover:text-[#f26430]">
                Our approach <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="mt-14 flex gap-10 border-t border-[#092544]/12 pt-6">
              <div><p className="font-['Playfair_Display'] text-3xl text-[#092544]">125<span className="text-[#f26430]">+</span></p><p className="mt-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#092544]/50">Trips thoughtfully planned</p></div>
              <div><p className="font-['Playfair_Display'] text-3xl text-[#092544]">99<span className="text-[#f26430]">%</span></p><p className="mt-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#092544]/50">Happy travelers</p></div>
            </div>
          </div>

          <div className="relative mx-auto h-[480px] w-full max-w-[500px] animate-[fadeUp_.9s_.1s_ease-out_both]">
            <div className="absolute right-0 top-0 h-[410px] w-[78%] overflow-hidden rounded-t-[180px] rounded-b-[12px] bg-[#e8d8c8]">
              <img src="/images/tsai-about-portrait.png" alt="A Tsai Travel planner reviewing a map" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
            <div className="absolute bottom-3 left-0 w-[53%] border border-[#f8f6f1] bg-[#092544] p-5 text-white shadow-[0_18px_40px_rgba(9,37,68,.18)]">
              <Compass size={23} className="mb-8 text-[#f7a27f]" />
              <p className="font-['Playfair_Display'] text-2xl leading-tight">“Go somewhere that gives you stories to tell.”</p>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[.18em] text-white/50">— The Tsai Travel note</p>
            </div>
            <div className="absolute bottom-0 right-2 flex h-20 w-20 items-center justify-center rounded-full border border-[#f26430] text-center text-[9px] font-bold uppercase leading-4 tracking-[.1em] text-[#f26430]">Since<br />2018</div>
          </div>
        </div>
      </section>

      <section id="story" className="bg-[#f1ede5] px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="relative">
            <div className="sticky top-28 rounded-[2px] bg-[#092544] p-7 text-white shadow-[16px_16px_0_#f26430] sm:p-9">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#f7a27f]">Our story</p>
              <p className="mt-7 font-['Playfair_Display'] text-4xl leading-[1.03] tracking-[-0.03em]">
                Making travel more meaningful.
              </p>
              <div className="mt-10 flex items-center gap-4 border-t border-white/15 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f26430]">
                  <Plane size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Tarisai</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/50">Founder &amp; Chief Strategist</p>
                </div>
              </div>
              <p className="mt-7 text-sm leading-6 text-white/60">
                Born in Zimbabwe. Based in Australia. Curious about everywhere.
              </p>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#f26430]">Meet the founder</p>
            <h2 className="mt-5 max-w-[690px] font-['Playfair_Display'] text-4xl leading-[1.05] tracking-[-0.035em] text-[#092544] sm:text-5xl">
              “Travel can transform confidence, identity, and connection.”
            </h2>
            <div className="mt-8 max-w-[680px] space-y-5 text-[15px] leading-7 text-[#092544]/68">
              <p>
                My name is Tarisai. I was born in Zimbabwe and moved to Australia ten years ago. Since then, I&apos;ve travelled across the world — exploring cultures, understanding people, and discovering how much a thoughtful journey can change the way we see ourselves.
              </p>
              <p>
                What began as helping friends and family plan safer, smoother, culturally informed trips slowly grew into a passion. For the past three years, I&apos;ve been developing Tsai Travel as a personalised, human-centred service focused on comfort, cultural awareness, accessibility, and genuine support.
              </p>
              <p>
                Whether you need a custom itinerary, cultural guidance, safety-focused planning, accessible options, or a Travel Buddy by your side, I&apos;m here to make your journey smooth, meaningful, and unforgettable.
              </p>
            </div>
            <div className="mt-10 border-t border-[#092544]/15 pt-7">
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#092544]/50">
                <Globe2 size={15} className="text-[#f26430]" /> Places that shaped the way we plan
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {travelledRegions.map((region) => (
                  <div key={region.label} className="border-l-2 border-[#f26430]/55 pl-4">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#092544]">{region.label}</p>
                    <p className="mt-2 text-xs leading-5 text-[#092544]/55">{region.places}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className="bg-[#092544] px-6 py-20 text-white lg:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-8 border-b border-white/15 pb-14 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#f7a27f]">Why Tsai Travel</p>
            <h2 className="max-w-[700px] font-['Playfair_Display'] text-4xl leading-[1.05] tracking-[-.035em] sm:text-5xl">A trusted second opinion for the world.</h2>
          </div>
          <div className="grid gap-px overflow-hidden bg-white/15 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return <article key={value.number} className="group bg-[#092544] px-7 py-9 transition-colors hover:bg-[#123656]">
                <div className="flex items-start justify-between"><span className="font-mono text-xs text-[#f7a27f]">{value.number}</span><Icon size={22} strokeWidth={1.5} className="text-[#f7a27f] transition-transform duration-500 group-hover:rotate-12" /></div>
                <h3 className="mt-16 max-w-[240px] font-['Playfair_Display'] text-2xl leading-tight">{value.title}</h3>
                <p className="mt-5 text-sm leading-6 text-white/58">{value.copy}</p>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#eadbc9] px-6 py-20 lg:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#f26430]">From idea to itinerary</p>
            <h2 className="mt-5 max-w-[370px] font-['Playfair_Display'] text-4xl leading-[1.05] tracking-[-.035em] text-[#092544]">The calm behind the scenes.</h2>
            <p className="mt-6 max-w-[350px] text-sm leading-7 text-[#092544]/65">We turn a blank page and a few “what ifs” into a journey that feels exciting, possible, and entirely yours.</p>
          </div>
          <div className="border-t border-[#092544]/20">
            {["A conversation, not a questionnaire.", "A considered first draft.", "A trip you can look forward to."].map((item, index) => (
              <div key={item} className="flex items-center gap-6 border-b border-[#092544]/20 py-6">
                <span className="font-mono text-xs text-[#f26430]">0{index + 1}</span><p className="font-['Playfair_Display'] text-2xl text-[#092544]">{item}</p><ArrowDownRight size={18} className="ml-auto text-[#f26430]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-col justify-between gap-5 border-b border-[#092544]/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#f26430]">The people behind your journey</p>
              <h2 className="mt-4 font-['Playfair_Display'] text-4xl tracking-[-0.03em] text-[#092544]">Deeply invested in your journey.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#092544]/55">Thoughtful support before, during, and after you go.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="flex items-center gap-5 border border-[#092544]/12 bg-[#f1ede5] p-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#092544] font-['Playfair_Display'] text-2xl text-[#f7a27f]">T</div>
              <div>
                <h3 className="font-['Playfair_Display'] text-2xl text-[#092544]">Tarisai</h3>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#f26430]">Founder &amp; Chief Strategist</p>
                <p className="mt-2 text-sm text-[#092544]/55">Shaping the vision, weaving cultural insight into thoughtful journeys, and keeping every detail moving with intention.</p>
              </div>
            </article>
            <article className="flex items-center gap-5 border border-[#092544]/12 bg-[#f1ede5] p-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f26430] font-['Playfair_Display'] text-2xl text-white">C</div>
              <div>
                <h3 className="font-['Playfair_Display'] text-2xl text-[#092544]">Chawndra</h3>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#f26430]">Director of Sales &amp; Marketing</p>
                <p className="mt-2 text-sm text-[#092544]/55">Connecting travellers with thoughtful journeys through clear guidance, warm relationships, and purposeful storytelling.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#f8f6f1] px-6 py-20 lg:px-8">
        <div className="mx-auto grid max-w-[920px] gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#f26430]">Good to know</p><h2 className="mt-5 font-['Playfair_Display'] text-4xl leading-tight text-[#092544]">Questions, answered plainly.</h2></div>
          <div>{faqs.map(([question, answer], index) => <div key={question} className="border-t border-[#092544]/15">
            <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-5 py-5 text-left font-['Playfair_Display'] text-xl text-[#092544]">
              {question}<ChevronDown size={18} className={`shrink-0 text-[#f26430] transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
            </button>
            {openFaq === index && <p className="max-w-[560px] pb-6 pr-8 text-sm leading-6 text-[#092544]/62">{answer}</p>}
          </div>)}</div>
        </div>
      </section>

      <section id="contact" className="bg-[#f26430] px-6 py-16 lg:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center">
          <div className="text-white"><p className="text-[10px] font-bold uppercase tracking-[.24em] text-white/70">Your next chapter</p><h2 className="mt-5 max-w-[570px] font-['Playfair_Display'] text-5xl leading-[.98] tracking-[-.04em]">Have a place in mind?</h2><p className="mt-5 max-w-[440px] text-sm leading-6 text-white/80">Tell us a little about it. We will come back with a thoughtful next step, not a sales pitch.</p><div className="mt-8 flex flex-wrap gap-5 text-xs font-bold uppercase tracking-[.14em] text-white/85"><span className="inline-flex items-center gap-2"><Mail size={15} /> hello@tsaitravel.co</span><span className="inline-flex items-center gap-2"><MapPin size={15} /> Australia · Everywhere</span></div></div>
          <form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="bg-[#f8f6f1] p-6 sm:p-8">
            {sent ? <div className="flex min-h-[190px] flex-col items-start justify-center"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8d8c8] text-[#f26430]"><Check size={20} /></div><h3 className="mt-5 font-['Playfair_Display'] text-2xl text-[#092544]">We will be in touch.</h3><p className="mt-2 text-sm text-[#092544]/60">Thanks for sharing a little of the dream.</p></div> : <><label className="text-[10px] font-bold uppercase tracking-[.16em] text-[#092544]/60">Where should we send the first note?</label><input required type="email" placeholder="Your email address" className="mt-3 w-full border-b border-[#092544]/25 bg-transparent py-3 text-sm text-[#092544] outline-none placeholder:text-[#092544]/35 focus:border-[#f26430]" /><button type="submit" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#092544] px-5 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-white transition-transform hover:-translate-y-0.5">Start a conversation <ArrowRight size={14} /></button></>}
          </form>
        </div>
      </section>
    </AppLayout>
  );
}