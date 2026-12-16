import { Link } from "react-router-dom";
import { ArrowRight, Megaphone, Building2 } from "lucide-react";

export default function DualConversionBanner() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Card 1: For Brands & SMBs */}
          <div className="relative overflow-hidden rounded-2xl bg-[#4F46E5] p-8 text-white shadow-card sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-semibold text-indigo-100">
              <Megaphone className="h-3.5 w-3.5" />
              <span>FOR BRANDS & SMBS</span>
            </div>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Ready to Launch a Contextual Campaign?
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-indigo-100 sm:text-base">
              Put your brand inside high-dwell gyms, clinics, and cafés at up to
              85% lower cost than static billboards - with live Proof-of-Play
              logs.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/advertise"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:bg-indigo-50"
              >
                <span>Launch a Campaign</span>
                <ArrowRight className="h-4 w-4 text-[#4F46E5]" />
              </Link>
              <Link
                to="/contact?type=advertiser"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <span>Talk to Sales</span>
              </Link>
            </div>
          </div>

          {/* Card 2: For Venue Owners */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-8 text-[#0F172A] shadow-card sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
              <Building2 className="h-3.5 w-3.5" />
              <span>FOR VENUE OWNERS</span>
            </div>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Monetize Your Venue Floor Space at ₹0 Cost.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Earn guaranteed recurring monthly rent with zero hardware spend,
              promotional screen slots, and strict competitor exclusivity.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#become-a-host"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                <span>Partner as a Host</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact?type=host"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-50"
              >
                <span>Contact Partnerships</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
