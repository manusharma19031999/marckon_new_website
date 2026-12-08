import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Send,
  CheckCircle2,
  MessageSquare,
  MapPin,
  Megaphone,
  Building2,
  ArrowRight,
} from "lucide-react";
import { CONTACT_INFO } from "../../config/cloudinary";

export default function ContactMainSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Question / Partnership",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch(CONTACT_INFO.googleSheetsWebhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          leadType: "contact",
          formType: "contact",
          sourcePage: "Contact Page",
          timestamp: new Date().toISOString(),
          ...formData,
        }),
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Contact form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappFollowUpUrl = `https://wa.me/919024090698?text=${encodeURIComponent(
    `Hi MARCKON Team, I just submitted an inquiry on the website.\nName: ${formData.name || "N/A"}\nTopic: ${formData.subject}`,
  )}`;

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] pt-12 pb-12 sm:pt-16 sm:pb-14">
      {/* Subtle Dot-Matrix Canvas Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 5 Cols: Jaipur Operations Hub + Map + Quick Shortcuts */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 border-t-4 border-t-[#4F46E5] bg-white p-6 shadow-card">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-[#0F172A]">
                    Jaipur Operations Hub
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed font-medium text-slate-600 sm:text-sm">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              {/* Responsive Google Maps Embed */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100">
                <iframe
                  title="MARCKON Jaipur Operations Hub Location"
                  src={CONTACT_INFO.googleMapsEmbedUrl}
                  className="h-64 w-full border-0 sm:h-72"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>

            {/* Dedicated Pipelines Card */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4F46E5]">
                DEDICATED ONBOARDING FLOWS
              </p>
              <div className="mt-4 space-y-3">
                <Link
                  to="/advertise#campaign-brief"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition hover:border-indigo-200 hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                      <Megaphone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">
                        Request a Media Plan
                      </p>
                      <p className="text-xs text-slate-500">
                        Select audience clusters &amp; duration
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#4F46E5]" />
                </Link>

                <Link
                  to="/#become-a-host"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition hover:border-indigo-200 hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">
                        Apply to Host a Screen
                      </p>
                      <p className="text-xs text-slate-500">
                        Earn monthly rent from 4 sq. ft.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#4F46E5]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: General Inquiry Form (Populates ContactInquiries Tab) */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-9 lg:col-span-7">
            <div className="border-b border-slate-200/80 pb-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                SEND A MESSAGE
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A]">
                Drop Us a Direct Inquiry
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Fill out the details below and our team will respond within 24
                business hours.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#0F172A]">
                  Message Received
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  Thank you,{" "}
                  <span className="font-semibold text-[#0F172A]">
                    {formData.name}
                  </span>
                  ! We’ve logged your inquiry under{" "}
                  <span className="font-semibold text-[#0F172A]">
                    {formData.subject}
                  </span>{" "}
                  and will get back to you shortly.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappFollowUpUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-2xs transition hover:bg-[#4338CA]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        subject: "General Question / Partnership",
                        message: "",
                      });
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Aarav Mehta"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#4F46E5] focus:bg-white focus:ring-2 focus:ring-[#4F46E5]/15"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#4F46E5] focus:bg-white focus:ring-2 focus:ring-[#4F46E5]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#4F46E5] focus:bg-white focus:ring-2 focus:ring-[#4F46E5]/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Inquiry Topic *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#4F46E5] focus:bg-white focus:ring-2 focus:ring-[#4F46E5]/15"
                  >
                    <option value="General Question / Partnership">
                      General Question / Partnership
                    </option>
                    <option value="Brand Advertising Inquiry">
                      Brand Advertising Inquiry
                    </option>
                    <option value="Venue Host / Standee Installation">
                      Venue Host / Standee Installation
                    </option>
                    <option value="Investor / Incubator & Media Relations">
                      Investor / Incubator &amp; Media Relations
                    </option>
                    <option value="Technical Support / 3D Visualizer">
                      Technical Support / 3D Visualizer
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us a bit about your query, campaign goals, or venue location..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#4F46E5] focus:bg-white focus:ring-2 focus:ring-[#4F46E5]/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? "Sending..." : "Send Inquiry"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
