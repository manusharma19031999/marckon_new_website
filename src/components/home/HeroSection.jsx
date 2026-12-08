import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { CLOUDINARY_ASSETS, CONTACT_INFO } from "../../config/cloudinary";

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const handleHostScroll = (e) => {
    e.preventDefault();
    document
      .getElementById("become-a-host")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] pt-8 pb-16 lg:pt-12 lg:pb-20">
      {/* Subtle architectural grid & soft indigo wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_70%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#4F46E5]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition & CTAs */}
          <div className="lg:col-span-6">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1.5 text-xs font-semibold text-[#4F46E5]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Contextual DOOH AdTech Network</span>
            </div>

            {/* Hero Headline (Demo Copy — Pass 1) */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              Physical Advertising, Finally{" "}
              <span className="text-[#4F46E5]">Contextual & Verified.</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Reach high-intent audiences inside vetted gym, clinic, café, and
              commercial lobby clusters at up to{" "}
              <span className="font-semibold text-[#0F172A]">
                85% lower cost
              </span>{" "}
              than static billboards - backed by live playback telemetry.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/advertise"
                className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA]"
              >
                Start Advertising
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="#become-a-host"
                onClick={handleHostScroll}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-slate-400 hover:bg-slate-50"
              >
                Monetize Your Venue
              </a>
            </div>

            {/* Subtle 3D/AR Visualizer Link */}
            <div className="mt-5">
              <a
                href={CONTACT_INFO.visualizerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600 transition hover:text-[#4F46E5]"
              >
                <span>Try Interactive 3D/AR Standee Visualizer</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#4F46E5]" />
              </a>
            </div>

            {/* Bottom Trust Strip (No screen counts/traction metrics) */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/90 pt-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Cost Efficiency
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F172A]">
                  Up to 85% Savings
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  SMART TARGETING
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F172A]">
                  Venue-Matched Loops
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Verification
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F172A]">
                  Live Playback & Reports
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Standee Visual + Floating Telemetry Cards */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Visual Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-card">
                {!imgError &&
                !CLOUDINARY_ASSETS.heroLobbyStandee.includes(
                  "YOUR_CLOUD_NAME",
                ) ? (
                  <img
                    src={CLOUDINARY_ASSETS.heroLobbyStandee}
                    alt="MARCKON Smart Digital Standee inside a commercial lobby"
                    onError={() => setImgError(true)}
                    className="h-[440px] w-full rounded-xl object-cover sm:h-[500px]"
                  />
                ) : (
                  /* Built-in Architectural Standee UI Preview before Cloudinary URL is added */
                  <div className="relative flex h-[440px] w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 via-slate-200/70 to-indigo-100/60 p-6 sm:h-[500px]">
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-300/50 to-transparent" />
                    {/* Sleek Digital Standee Frame */}
                    <div className="relative z-10 flex h-[360px] w-[195px] flex-col justify-between rounded-2xl border-[6px] border-[#0F172A] bg-[#0F172A] p-2 shadow-2xl sm:h-[400px] sm:w-[215px]">
                      <div className="flex h-full w-full flex-col justify-between rounded-lg bg-gradient-to-b from-[#4F46E5] via-indigo-600 to-slate-900 p-5 text-white">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] tracking-widest text-indigo-200">
                            MARCKON
                          </span>
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>
                        <div>
                          <p className="text-lg font-bold leading-snug">
                            Advertise your brand here with Marckon
                          </p>
                          <p className="mt-2 font-mono text-[10px] text-indigo-200">
                            CONTEXTUAL · VERIFIED
                          </p>
                        </div>
                        <div className="rounded-md bg-white/10 px-2.5 py-1.5 font-mono text-[10px] backdrop-blur-xs">
                          SLOT: EXCLUSIVE
                        </div>
                      </div>
                      {/* Standee Base Pedestal */}
                      <div className="mx-auto -mb-5 h-3 w-28 rounded-b-lg bg-slate-800" />
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Card Top-Right: Cloud Uptime */}
              <div className="absolute -right-2 top-6 rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-card backdrop-blur-md sm:-right-5 sm:p-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-lg font-bold leading-none text-[#0F172A]">
                      99.5%+
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      Cloud CMS Uptime
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Card Bottom-Left: Cryptographic Proof-of-Play */}
              <div className="absolute -bottom-5 -left-2 max-w-[250px] rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-card backdrop-blur-md sm:-left-6 sm:p-4">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-[#0F172A]">
                        Verified Proof-of-Play Logs
                      </p>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    </div>
                    {/* <p className="mt-1 font-mono text-[11px] text-slate-500">
                      HASH: 0x9F4A...82C1 · VERIFIED
                    </p> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
