import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { ArrowRight, Check, ChevronDown, Clock3, MessageCircle, Search } from "lucide-react";

const faqs = [
  {
    category: "Why use a travel advisor",
    question: "Why use a Travel Advisor?",
    answer:
      "Planning should be joyful — not overwhelming. We manage details, tailor your trip, and save you time.",
  },
  {
    category: "Why use a travel advisor",
    question: "What else do you provide besides activities?",
    answer:
      "In addition to activities, we curate complete travel experiences including major sporting events, concerts, nightlife, cultural experiences, dining recommendations, and special occasion planning tailored to each trip.",
  },
  {
    category: "Why use a travel advisor",
    question: "Do you provide support during the trip?",
    answer:
      "Yes. We provide ongoing support throughout your trip and will be available via phone, email, and WhatsApp to assist with any questions, itinerary updates, or travel-related concerns during your holiday; based on the package you choose.",
  },
  {
    category: "Why use a travel advisor",
    question: "Do you travel with clients to the destination?",
    answer:
      "Yes, we can accompany clients on selected trips upon request. In these cases, clients will be responsible for covering the travel-related expenses for our team member, including flights, accommodation, meals, and any applicable travel costs. This service is ideal for group trips, special occasions, or clients who would prefer additional support during their travels.",
  },
  {
    category: "Your itinerary",
    question: "What is included in a tour package?",
    answer:
      "All TSai Travel packages include a personalised itinerary tailored to your travel style and destination. Depending upon the package selected, additional services may include booking assistance, accessibility planning, safety guidance, event planning, real-time travel support, daily check-ins, and travel companion services. The level of support varies by package.",
  },
  {
    category: "Your itinerary",
    question: "What type of travel itineraries do you offer?",
    answer:
      "We create personalised travel itineraries for a wide range of travellers and travel styles. Whether you’re planning a solo adventure, a romantic getaway, a family holiday, a group trip, or a luxury escape, we tailor every itinerary to your interests, budget, pace and preferences.",
  },
  {
    category: "Your itinerary",
    question: "How are itineraries created?",
    answer:
      "Clients submit a booking enquiry with their destination, travel group details, interests, and preferences. We then contact them via their preferred method to discuss and present a customised itinerary tailored to their needs, while keeping the process simple and efficient with minimal back-and-forth communication.",
  },
  {
    category: "Your itinerary",
    question: "Can you help plan special celebrations and surprises?",
    answer:
      "Yes! We can help you plan special occasions such as birthdays, anniversaries, proposals, engagements, honeymoons, and other celebrations by incorporating memorable experiences into your personalised itinerary. Our goal is to help make your trip as special and stress-free as possible.",
  },
  {
    category: "Payments & changes",
    question: "What payment methods do you accept?",
    answer:
      "We accept PayPal, bank transfers, and secure online payments for your convenience.",
  },
  {
    category: "Payments & changes",
    question: "Is full payment due immediately?",
    answer:
      "Yes. Payment is required upfront. Our itineraries are customised specifically for each client, so payment is required before we begin planning and creating your personalised travel itinerary.",
  },
  {
    category: "Payments & changes",
    question: "Can I cancel my booking?",
    answer:
      "If a client chooses to cancel Sai Travel services after work has commenced, no refund of planning fees will be provided. Cancellations must be submitted in writing. Any supplier bookings already made are subject to the individual supplier’s cancellation and refund terms.",
  },
  {
    category: "Payments & changes",
    question: "Will I receive a refund after cancellation?",
    answer:
      "All planning, consultation, and itinerary design fees charged by Sai Travel are non-refundable once work has commenced. This includes research, itinerary development, supplier communications, and time spent coordinating travel arrangements.",
  },
  {
    category: "Payments & changes",
    question: "Can I change my travel dates later?",
    answer:
      "Requests to change travel dates, destinations, or major itinerary components may be treated as a cancellation and re-engagement of services. Additional planning fees may apply depending on the scope of changes requested.",
  },
];

const categories = ["All questions", "Why use a travel advisor", "Your itinerary", "Payments & changes"];

export default function FAQPage() {
  const [open, setOpen] = useState(0);
  const [category, setCategory] = useState("All questions");
  const [query, setQuery] = useState("");
  const [sent, setSent] = useState(false);

  const visibleFaqs = faqs.filter((item) => {
    const inCategory = category === "All questions" || item.category === category;
    const inQuery =
      !query.trim() ||
      `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase());
    return inCategory && inQuery;
  });

  return (
    <AppLayout>
      <section id="faq" className="relative overflow-hidden border-b border-[#092544]/10 bg-[#e8edf0] px-6 pb-14 pt-14 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border-[38px] border-[#f26430]/15" />
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="animate-[fadeUp_600ms_ease-out_both]">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#f26430]">
              <span className="h-px w-10 bg-[#f26430]" /> Good to know
            </p>
            <h1 className="max-w-xl font-['Playfair_Display'] text-5xl leading-[0.98] tracking-[-0.04em] text-[#092544] sm:text-6xl lg:text-[76px]">
              Questions, considered.
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-[#092544]/68">
              The practical details behind a smoother journey. Clear answers now, more confidence when it is time to go.
            </p>
          </div>
          <div className="relative rounded-[2px] bg-[#092544] p-7 text-white shadow-[16px_16px_0_#f26430] sm:p-9 lg:mb-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f7a27f]">Our promise</p>
            <p className="mt-5 font-['Playfair_Display'] text-3xl leading-tight">
              “Travel With Confidence — Every Trip Planned With Care and Clarity”
            </p>
            <div className="mt-7 flex items-center gap-5 border-t border-white/15 pt-5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/55">
              <span>125+ successful trips</span><span className="h-1 w-1 rounded-full bg-[#f26430]" /><span>99% happy travelers</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 py-14 lg:px-8 lg:py-20">
        <div className="mb-9 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f26430]">The details</p>
            <h2 className="mt-3 font-['Playfair_Display'] text-4xl tracking-[-0.03em] text-[#092544]">Find your answer</h2>
          </div>
          <label className="flex w-full items-center gap-3 border-b border-[#092544]/25 pb-3 text-[#092544]/45 lg:max-w-[290px]">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions"
              aria-label="Search questions"
              className="w-full bg-transparent text-sm text-[#092544] outline-none placeholder:text-[#092544]/45"
            />
          </label>
        </div>
        <div className="mb-10 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => { setCategory(item); setOpen(0); }}
              className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-all ${
                category === item ? "border-[#092544] bg-[#092544] text-white" : "border-[#092544]/15 text-[#092544]/60 hover:border-[#f26430] hover:text-[#f26430]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="hidden border-l-2 border-[#f26430] pl-6 lg:block">
            <p className="font-['Playfair_Display'] text-2xl leading-tight text-[#092544]">A little clarity goes a long way.</p>
            <p className="mt-4 text-sm leading-6 text-[#092544]/60">We believe planning should feel exciting, not like another admin task.</p>
            <div className="mt-10 grid gap-5 text-xs text-[#092544]/65">
              <span className="flex items-center gap-3"><Clock3 size={16} className="text-[#f26430]" /> Thoughtful response within 2 days</span>
               <span className="flex items-center gap-3"><Check size={16} className="text-[#f26430]" /> Clear planning before you commit</span>
              <span className="flex items-center gap-3"><MessageCircle size={16} className="text-[#f26430]" /> A real person on your side</span>
            </div>
          </aside>
          <div className="divide-y divide-[#092544]/12">
            {visibleFaqs.length ? visibleFaqs.map((item, index) => {
              const isOpen = open === index;
              return (
                <div key={item.question} className="group">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 py-6 text-left transition-colors hover:text-[#f26430]"
                  >
                    <span className="flex items-start gap-5"><span className="pt-1 font-mono text-[10px] text-[#f26430]">0{index + 1}</span><span className="text-base font-semibold text-[#092544] group-hover:text-[#f26430] sm:text-lg">{item.question}</span></span>
                    <ChevronDown size={19} className={`shrink-0 text-[#f26430] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden pl-11 pr-8 text-sm leading-7 text-[#092544]/65">{item.answer}</div>
                  </div>
                </div>
              );
            }) : <div className="py-12 text-center text-sm text-[#092544]/60">No questions match that search. Try a different phrase.</div>}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f26430] px-6 py-12 lg:px-8 lg:py-14">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">Still have questions?</p>
            <h2 className="mt-2 font-['Playfair_Display'] text-3xl tracking-[-0.02em]">Let&apos;s talk it through.</h2>
            <p className="mt-2 text-sm text-white/78">Tell us what is on your mind. We&apos;ll get back to you within two days.</p>
          </div>
          <button type="button" onClick={() => setSent(true)} className="inline-flex items-center justify-center gap-3 self-start rounded-full bg-[#092544] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-1 sm:self-auto">
            {sent ? "Message received" : "Send us a note"} {sent ? <Check size={15} /> : <ArrowRight size={15} />}
          </button>
        </div>
      </section>
    </AppLayout>
  );
}