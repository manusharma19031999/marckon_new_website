import { useState } from "react";
import { CONTACT_INFO } from "../../config/cloudinary";
import {
  IndianRupee,
  ShieldCheck,
  Wrench,
  Sparkles,
  Building2,
  CheckCircle2,
  Send,
  MessageSquare,
} from "lucide-react";

const hostGuarantees = [
  {
    title: "₹0 Hardware & Maintenance Cost",
    description:
      "MARCKON supplies, installs, and maintains commercial-grade smart standees with zero upfront or recurring hardware spend.",
    icon: Wrench,
  },
  {
    title: "Guaranteed Monthly Passive Rent",
    description:
      "Earn predictable fixed monthly rental income from just 2×2 sq. ft. of idle lobby, reception, or waiting-area floor space.",
    icon: IndianRupee,
  },
  {
    title: "100% Competitor-Free Screen Guarantee",
    description:
      "Guarantee a competitor-free advertising space in your venue, with no rival brands or competing businesses displayed on your digital screen - EVER.",
    icon: ShieldCheck,
  },
  {
    title: "Exclusive Advertising Rates for Hosts",
    description:
      "Unlock exclusive host-only advertising discounts to promote your memberships, seasonal menus, and in-house offers in crisp HD on your digital signage screen.",
    icon: Sparkles,
  },
];

export default function VenueHostSection() {
  const [formData, setFormData] = useState({
    venueName: "",
    category: "Gyms, Health Clubs & Yoga Studios",
    cityLocality: "",
    dailyFootfall: "",
    contactInfo: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch(CONTACT_INFO.googleSheetsWebhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          leadType: "venue_host",
          formType: "venue_host",
          sourcePage: "Home - Venue Host Section",
          timestamp: new Date().toISOString(),
          ...formData,
        }),
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Google Sheets submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappPrefillUrl = `https://wa.me/919024090698?text=${encodeURIComponent(
    `Hi MARCKON Team, I want to apply as a Venue Host.\nVenue: ${formData.venueName || "N/A"}\nCategory: ${formData.category}\nLocation: ${formData.cityLocality || "N/A"}\nEst. Daily Footfall: ${formData.dailyFootfall || "N/A"}`,
  )}`;

  return (
    <section
      id="become-a-host"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Host Value Proposition & 4 Guarantees */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
              <Building2 className="h-3.5 w-3.5" />
              <span>FOR VENUE OWNERS & HOSTS</span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Turn 4 Sq. Ft. of Idle Space Into Recurring Monthly Rent.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Own a gym, café, clinic, or commercial space? Partner with MARCKON
              as a digital signage host to earn guaranteed monthly passive
              income at zero investment.
            </p>

            {/* 4 Host Guarantees */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {hostGuarantees.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-5 transition hover:border-indigo-200 hover:bg-white hover:shadow-card"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3.5 text-sm font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Inline Venue Host Application Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 shadow-card sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    Apply to Host a MARCKON Screen
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Quick venue eligibility check · Zero upfront investment
                  </p>
                </div>
                <span className="rounded-md bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#4F46E5]">
                  ₹0 CAPEX
                </span>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-[#0F172A]">
                    Venue Application Received
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you! Our venue partnerships team will review{" "}
                    <span className="font-semibold text-[#0F172A]">
                      {formData.venueName}
                    </span>{" "}
                    and reach out within 24 hours.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4338CA]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Fast-Track via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Submit Another Venue
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Venue Name *
                    </label>
                    <input
                      type="text"
                      name="venueName"
                      required
                      value={formData.venueName}
                      onChange={handleChange}
                      placeholder="e.g., IronPulse Fitness Club"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Venue Category *
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
                      >
                        <option>Gyms, Health Clubs & Yoga Studios</option>
                        <option>Hospitals, Clinics & Diagnostic Centers</option>
                        <option>Cafés, Restaurants & Bars</option>
                        <option>Retail, Co-Working & Salons</option>
                        <option>Other Commercial Space</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        City / Locality *
                      </label>
                      <input
                        type="text"
                        name="cityLocality"
                        required
                        value={formData.cityLocality}
                        onChange={handleChange}
                        placeholder="e.g., C-Scheme, Jaipur"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Est. Daily Footfall *
                      </label>
                      <select
                        name="dailyFootfall"
                        required
                        value={formData.dailyFootfall}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
                      >
                        <option value="">Select footfall range</option>
                        <option value="100–250 visitors/day">
                          100–250 visitors/day
                        </option>
                        <option value="250–500 visitors/day">
                          250–500 visitors/day
                        </option>
                        <option value="500–1,000+ visitors/day">
                          500–1,000+ visitors/day
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Phone or Email *
                      </label>
                      <input
                        type="text"
                        name="contactInfo"
                        required
                        value={formData.contactInfo}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {isSubmitting
                        ? "Submitting..."
                        : "Request Venue Assessment"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
