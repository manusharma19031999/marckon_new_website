import { useState } from "react";
import { CLOUDINARY_ASSETS, CONTACT_INFO } from "../../config/cloudinary";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Play,
  Sparkles,
  Settings,
  Send,
  ShieldCheck,
  Clock,
  ArrowUpRight,
  MonitorPlay,
  FileCheck2,
  Lock,
} from "lucide-react";

const launchSteps = [
  {
    step: "01",
    title: "Select Your Clusters",
    description:
      "Pick the audience verticals and Jaipur localities that match your ideal buyer profile.",
  },
  {
    step: "02",
    title: "Preview in 3D / AR",
    description:
      "Inspect your 1080×1920 vertical creative on a full-scale MARCKON standee before launch.",
  },
  {
    step: "03",
    title: "Instant Cloud Sync",
    description:
      "Your ad deploys over-the-air across active screens - no printing delays or physical visits.",
  },
  {
    step: "04",
    title: "Verify & Track Plays",
    description:
      "Monitor live playback from your phone with timestamped Proof-of-Play daily reports.",
  },
];

export default function CampaignBriefFormSection({
  selectedClusters,
  audienceStage,
}) {
  const [formData, setFormData] = useState({
    brandName: "",
    contactName: "",
    phone: "",
    email: "",
    targetCity: "Jaipur",
    campaignDuration: "1 Month",
    notes: "",
  });

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [videoError, setVideoError] = useState(false);

  const hasCloudinaryVideo =
    !videoError &&
    Boolean(CLOUDINARY_ASSETS.advertiseDemoVideo) &&
    !CLOUDINARY_ASSETS.advertiseDemoVideo.includes("YOUR_CLOUD_NAME");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const scriptUrl =
      import.meta.env.VITE_GOOGLE_SCRIPT_URL ||
      CONTACT_INFO.googleSheetsWebhookUrl;

    if (!scriptUrl) {
      setStatus("error");
      setErrorMessage(
        "Lead endpoint is not configured yet. Please add VITE_GOOGLE_SCRIPT_URL in your .env file.",
      );
      return;
    }

    try {
      await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          leadType: "advertiser",
          sourcePage: "Advertise Page",
          timestamp: new Date().toISOString(),
          audienceStage: audienceStage || "direct",
          selectedClusters: selectedClusters.join(", "),
          ...formData,
        }),
      });

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to submit your campaign brief right now. Please check your connection and try again.",
      );
    }
  };

  return (
    <>
      {/* STEP 2: Full-Width Aligned Media Plan Form (Matches Step 1 Grid & Header) */}
      <section
        id="campaign-brief"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border-2 border-slate-200/90 bg-white p-6 shadow-card sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left 5 Cols: Consistent Step-2 Header + Live Cluster Summary */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
                    <Send className="h-3.5 w-3.5" />
                    <span>STEP 2 · GET YOUR MEDIA PLAN</span>
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                    Request Cluster Availability & Pricing.
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Your selected venue clusters are pre-attached. Our Jaipur
                    team will share open screen locations, daily play estimates,
                    and transparent pilot rates within 24 hours.
                  </p>

                  {/* Live Selection Summary Box */}
                  <div className="mt-6 rounded-xl border border-indigo-100 bg-[#F8FAFC] p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Clusters Selected
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      {/* <span className="rounded-md bg-[#4F46E5] px-2.5 py-1 font-mono text-xs font-semibold text-white">
                        Contextual Pilot · Jaipur
                      </span> */}
                      {selectedClusters.map((cluster) => (
                        <span
                          key={cluster}
                          className="rounded-md border border-indigo-200 bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-semibold uppercase text-[#4F46E5]"
                        >
                          {cluster}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Reassurance Strip */}
                <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                    <span>
                      Custom media plan & slot rates delivered in under 24 hrs
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                    <span>
                      Zero agency retainers · Timestamped Proof-of-Play included
                    </span>
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: Input Form */}
              <div className="lg:col-span-7">
                {status === "success" ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50/40 p-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#0F172A]">
                      Campaign Brief Received
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Thank you! We have logged your cluster preferences and
                      will send over available venue locations and slot pricing
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-6 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#4F46E5] hover:text-[#4F46E5]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="adv-brandName"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Brand / Company Name *
                        </label>
                        <input
                          id="adv-brandName"
                          name="brandName"
                          type="text"
                          required
                          value={formData.brandName}
                          onChange={handleChange}
                          placeholder="e.g., ZyloPay Fintech"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="adv-contactName"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Your Name & Role *
                        </label>
                        <input
                          id="adv-contactName"
                          name="contactName"
                          type="text"
                          required
                          value={formData.contactName}
                          onChange={handleChange}
                          placeholder="e.g., Ananya Verma (Marketing)"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="adv-phone"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="adv-phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98XXX XXXXX"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="adv-email"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Work Email
                        </label>
                        <input
                          id="adv-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="adv-targetCity"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Target City / Localities *
                        </label>
                        <input
                          id="adv-targetCity"
                          name="targetCity"
                          type="text"
                          required
                          value={formData.targetCity}
                          onChange={handleChange}
                          placeholder="e.g., Malviya Nagar, C-Scheme, Vaishali Nagar"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="adv-campaignDuration"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Estimated Campaign Duration
                        </label>
                        <select
                          id="adv-campaignDuration"
                          name="campaignDuration"
                          value={formData.campaignDuration}
                          onChange={handleChange}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
                        >
                          <option value="15 Days (Trial / Event)">
                            15 Days (Trial / Event)
                          </option>
                          <option value="1 Month">1 Month</option>
                          <option value="3 Months (Quarterly)">
                            3 Months (Quarterly)
                          </option>
                          <option value="6+ Months (Brand Building)">
                            6+ Months (Brand Building)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="adv-notes"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        Campaign Goal or Preferred Pin Codes (Optional)
                      </label>
                      <textarea
                        id="adv-notes"
                        name="notes"
                        rows={2}
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Tell us about your launch date, target audience, or creative readiness..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/15"
                      />
                    </div>

                    {status === "error" && (
                      <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Campaign Brief...</span>
                        </>
                      ) : (
                        <>
                          <span>Get Custom Cluster Proposal</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Advertiser Portal Callout */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
              <Lock className="h-3.5 w-3.5" />
              ADVERTISER PORTAL
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
              Already running a campaign with MARCKON?
            </h2>
            <p className="max-w-2xl text-sm text-slate-600">
              Access your dedicated dashboard to manage scheduled creatives,
              monitor live screen status across venues, and download timestamped
              Proof-of-Play reports.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MonitorPlay className="h-4 w-4 text-[#4F46E5]" />
                Live Screen Feed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="h-4 w-4 text-[#4F46E5]" />
                Download Proof-of-Play Reports
              </span>
            </div>
          </div>

          <a
            href="https://app.marckon.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            Open Campaign Portal
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Bottom Section: Tightened Spacing into HOW IT WORKS + Video Showcase */}
      <section className="bg-white pt-12 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              HOW IT WORKS
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
              From Creative File to Live Screen{" "}
              <span className="block sm:mt-1">in 4 Simple Steps</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Zero printing vendors, zero manual USB updates - see how quickly
              your brand goes live across curated MARCKON screens.
            </p>
          </div>

          {/* Compact 4-Step Strip */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {launchSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 shadow-2xs"
              >
                <span className="font-mono text-xs font-bold text-[#4F46E5]">
                  STEP {item.step}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Continuous Auto-Replaying Campaign Walkthrough Video */}
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-[#0F172A] px-5 py-3 text-white">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  <span>MARCKON CAMPAIGN LAUNCH WALKTHROUGH</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                  <Settings className="h-3 w-3" />
                  <span>HD</span>
                </span>
              </div>

              <div className="relative aspect-video w-full bg-[#0F172A]">
                {hasCloudinaryVideo ? (
                  <video
                    src={CLOUDINARY_ASSETS.advertiseDemoVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setVideoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-slate-900 to-indigo-950 p-6 text-center text-white">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/30 bg-[#4F46E5]/20 text-indigo-300">
                      <Play className="h-6 w-6 fill-current" />
                    </div>
                    <p className="mt-4 text-base font-bold sm:text-lg">
                      Campaign Launch Video Walkthrough
                    </p>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                      Auto-looping showcase demonstrating how fast brands upload
                      creatives, sync to clusters, and verify live playback.
                    </p>
                    <span className="mt-4 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-indigo-300">
                      Ready for Cloudinary MP4 URL
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
