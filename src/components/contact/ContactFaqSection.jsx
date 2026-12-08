import { useState } from "react";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { CONTACT_INFO } from "../../config/cloudinary";

const faqs = [
  {
    number: "01",
    question: "How quickly can an ad campaign go live on MARCKON screens?",
    answer:
      "Once your 9:16 creative is finalized and cluster slots are confirmed, campaigns are deployed over-the-air via our cloud CMS within 24 to 48 hours—with zero printing or physical installation delays.",
  },
  {
    number: "02",
    question: "Is there any hardware or maintenance cost for venue hosts?",
    answer:
      "None at all. MARCKON supplies, installs, and maintains the commercial-grade vertical digital standee at ₹0 upfront or recurring cost, while paying you predictable monthly passive rent.",
  },
  {
    number: "03",
    question: "Can I preview how my ad looks on a standee before booking?",
    answer:
      "Yes! Open our interactive 3D & AR Visualizer (visualizer.marckon.com), upload your creative to see it live on the 3D standee, and tap “View in your room” on mobile to place it in real life using your camera.",
  },
  {
    number: "04",
    question: "How does MARCKON verify that my advertisement actually played?",
    answer:
      "Every screen runs our Proof-of-Play telemetry engine, recording timestamped playback logs and device health metrics so you have complete transparency into your campaign's delivery.",
  },
  {
    number: "05",
    question: "Which localities in Jaipur does MARCKON focus on?",
    answer:
      "We curate high-dwell indoor venues—including fitness studios, specialty cafés, clinics, and commercial lobbies—across key Jaipur hubs such as C-Scheme, Malviya Nagar, Vaishali Nagar, Mansarovar, and Tonk Road.",
  },
];

export default function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#F8FAFC] via-[#EEF2FF]/35 to-[#F8FAFC] py-16 sm:py-20">
      {/* Subtle Diagonal Architectural Line Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,#cbd5e1_0px,#cbd5e1_1px,transparent_1px,transparent_28px)] opacity-25"
      />

      {/* Soft Royal Indigo Top-Center Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-200/35 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 Cols: Sticky Editorial Context Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Everything You Need to Know About Partnering With MARCKON
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear answers on campaign launch timelines, zero-cost venue
              hosting, 3D/AR creative previews, and playback verification.
            </p>

            <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white/90 p-5 shadow-2xs backdrop-blur-xs">
              <p className="text-xs font-bold text-[#0F172A]">
                Need a custom answer?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Message our Jaipur team directly on WhatsApp for tailored
                cluster recommendations.
              </p>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3.5 inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#4338CA]"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right 8 Cols: Smooth Accordion Stack */}
          <div className="space-y-3.5 lg:col-span-8">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-indigo-200 bg-gradient-to-br from-[#EEF2FF]/50 via-white to-white shadow-card ring-1 ring-[#4F46E5]/10"
                      : "border-slate-200/90 bg-white/90 backdrop-blur-xs hover:border-indigo-200/70 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-7 sm:py-5"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <span
                        className={`font-mono text-xs font-bold transition-colors duration-300 ${
                          isOpen ? "text-[#4F46E5]" : "text-slate-400"
                        }`}
                      >
                        {faq.number}
                      </span>
                      <span className="text-sm font-bold text-[#0F172A] sm:text-base">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-[#4F46E5] text-white"
                          : "bg-[#F8FAFC] text-slate-500 ring-1 ring-slate-200/80"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ease-in-out ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Soft Height & Opacity Accordion Body */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-slate-200/60 px-5 pt-3.5 pb-5 pl-12 text-xs leading-relaxed text-slate-600 sm:px-7 sm:pb-6 sm:pl-15 sm:text-sm">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
