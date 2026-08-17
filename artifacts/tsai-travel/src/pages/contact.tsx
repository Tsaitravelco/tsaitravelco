import { useState, type FormEvent } from "react";
import { AppLayout } from "@/components/AppLayout";
import { ArrowRight, Check, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { submitContactInquiry } from "@/lib/contact";

const destinations = ["Japan", "Italy", "Portugal", "New Zealand", "Southeast Asia", "Not sure yet"];
const timings = ["Next 3 months", "3–6 months", "6–12 months", "Just exploring"];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [destination, setDestination] = useState("");
  const [timing, setTiming] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    try {
      await submitContactInquiry({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        destination,
        timing,
        message: String(formData.get("message") ?? ""),
        source: "Contact page",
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
      <section className="relative overflow-hidden bg-[#092544] px-6 pb-14 pt-16 text-[#f8f6f1] lg:px-8 lg:pb-20 lg:pt-20">
        <div className="pointer-events-none absolute -right-24 -top-40 h-[520px] w-[520px] rounded-full border border-[#f7a27f]/20" />
        <div className="pointer-events-none absolute -right-8 -top-24 h-[380px] w-[380px] rounded-full border border-[#f7a27f]/15" />
        <div className="relative mx-auto max-w-[1180px]">
          <p className="animate-[fadeUp_.6s_ease-out_both] text-[10px] font-bold uppercase tracking-[0.24em] text-[#f7a27f]">
            Let&apos;s make a plan
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <h1 className="max-w-3xl font-['Playfair_Display'] text-5xl leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[76px]">
              A remarkable trip starts with a <span className="text-[#f7a27f]">conversation.</span>
            </h1>
            <p className="max-w-sm pb-1 text-sm leading-6 text-white/65 lg:justify-self-end">
              Tell us what you&apos;re imagining. We&apos;ll bring the questions, the local insight, and a clear path forward.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/15 pt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">
            <span className="flex items-center gap-2"><Check size={14} className="text-[#f7a27f]" /> 125+ successful trips</span>
            <span className="flex items-center gap-2"><Check size={14} className="text-[#f7a27f]" /> 99% happy travelers</span>
            <span className="flex items-center gap-2"><Check size={14} className="text-[#f7a27f]" /> 50+ destinations</span>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f8f6f1] px-6 py-12 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <aside className="lg:pt-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f26430]">The warm handoff</p>
            <h2 className="mt-4 font-['Playfair_Display'] text-4xl leading-tight tracking-[-0.03em] text-[#092544]">
              Travel with confidence — every trip planned with care and clarity.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#092544]/65">
              No pressure, no cookie-cutter itineraries. Just an honest first conversation about the trip that feels like you.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#092544]/12 pt-6">
              <div className="flex gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f26430]/10 text-[#f26430]"><Mail size={16} /></span>
                <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#092544]/45">Email us</p><a href="mailto:hello@tsaitravel.co" className="mt-1 block text-sm font-semibold text-[#092544] hover:text-[#f26430]">hello@tsaitravel.co</a></div>
              </div>
              <div className="flex gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f26430]/10 text-[#f26430]"><Phone size={16} /></span>
                <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#092544]/45">Call our studio</p><a href="tel:+14155550184" className="mt-1 block text-sm font-semibold text-[#092544] hover:text-[#f26430]">+1 415 555 0184</a></div>
              </div>
              <div className="flex gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f26430]/10 text-[#f26430]"><Clock3 size={16} /></span>
                <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#092544]/45">Our promise</p><p className="mt-1 text-sm font-semibold text-[#092544]">A thoughtful reply within 2 business days.</p></div>
              </div>
            </div>
            <p className="mt-10 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#092544]/45"><MapPin size={14} className="text-[#f26430]" /> Australia-based · Working worldwide</p>
          </aside>

          <div className="rounded-[2px] border border-[#092544]/12 bg-white/45 p-6 shadow-[0_18px_50px_rgba(9,37,68,0.06)] sm:p-9">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f26430]">Start here</p><h3 className="mt-2 font-['Playfair_Display'] text-3xl text-[#092544]">Tell us the good stuff.</h3></div>
                  <span className="hidden text-right text-[10px] uppercase leading-5 tracking-[0.12em] text-[#092544]/40 sm:block">Takes about<br />2 minutes</span>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block"><span className="field-label">Your name</span><input required name="name" placeholder="First and last name" className="field-input" /></label>
                  <label className="block"><span className="field-label">Email address</span><input required type="email" name="email" placeholder="you@example.com" className="field-input" /></label>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block"><span className="field-label">Where are you dreaming of?</span><select required value={destination} onChange={(e) => setDestination(e.target.value)} className="field-input"><option value="">Choose a destination</option>{destinations.map((item) => <option key={item}>{item}</option>)}</select></label>
                  <label className="block"><span className="field-label">When are you thinking?</span><select required value={timing} onChange={(e) => setTiming(e.target.value)} className="field-input"><option value="">Choose a timeframe</option>{timings.map((item) => <option key={item}>{item}</option>)}</select></label>
                </div>
                <label className="block"><span className="field-label">A little more about the trip</span><textarea required name="message" rows={5} placeholder="Who are you traveling with? What would make this feel unforgettable?" className="field-input resize-none" /></label>
                 {error && <p role="alert" className="rounded-sm bg-[#f26430]/10 px-4 py-3 text-sm text-[#b53f1d]">{error}</p>}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-[#092544]/10 pt-6 sm:flex-row sm:items-center">
                  <p className="max-w-xs text-[11px] leading-5 text-[#092544]/48">By sending this, you&apos;re starting a conversation — not committing to a booking.</p>
                   <button type="submit" disabled={sending} className="group inline-flex items-center gap-3 rounded-full bg-[#f26430] px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#dc5324] disabled:cursor-wait disabled:opacity-60">{sending ? "Sending..." : "Send inquiry"} <Send size={15} className="transition-transform group-hover:translate-x-0.5" /></button>
                </div>
              </form>
            ) : (
              <div className="flex min-h-[470px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f26430] text-white"><Check size={28} strokeWidth={2.5} /></div>
                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.22em] text-[#f26430]">It&apos;s on its way</p>
                <h3 className="mt-3 font-['Playfair_Display'] text-4xl text-[#092544]">We&apos;ll take it from here.</h3>
                <p className="mt-4 max-w-sm text-sm leading-6 text-[#092544]/62">Thanks for trusting us with the first step. A Tsai Travel editor will be in touch within 2 business days with a few thoughtful questions.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#092544] hover:text-[#f26430]">Send another inquiry <ArrowRight size={14} /></button>
              </div>
            )}
          </div>
        </div>
      </section>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:translateY(0) } }
        .field-label { display:block; margin-bottom:.55rem; color:rgba(9,37,68,.62); font-size:10px; font-weight:700; letter-spacing:.14em; text-transform:uppercase }
        .field-input { width:100%; border:0; border-bottom:1px solid rgba(9,37,68,.2); background:transparent; padding:.55rem 0 .7rem; color:#092544; font-size:.875rem; outline:none; transition:border-color .2s, box-shadow .2s }
        .field-input::placeholder { color:rgba(9,37,68,.34) }
        .field-input:focus { border-color:#f26430; box-shadow:0 1px 0 #f26430 }
      `}</style>
    </AppLayout>
  );
}