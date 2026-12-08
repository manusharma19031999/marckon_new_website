import { useState } from "react";
import {
  ShieldCheck,
  Smartphone,
  RefreshCw,
  Box,
  ArrowUpRight,
  Cpu,
  CheckCircle2,
  Terminal,
} from "lucide-react";
import { CLOUDINARY_ASSETS, CONTACT_INFO } from "../../config/cloudinary";

const techFeatures = [
  {
    id: "proof-of-play",
    title: "Cryptographic Proof-of-Play Logs",
    description:
      "Track every ad impression with timestamped playback records and daily play counts for transparent, verifiable ad performance.",
    icon: ShieldCheck,
  },
  {
    id: "mobile-verify",
    title: "Live Mobile Verification",
    description:
      "Verify your campaign playing in real time directly from your phone without visiting the physical venue.",
    icon: Smartphone,
  },
  {
    id: "campaign-refresh",
    badge: "CREATIVE AGILITY",
    title: "Zero-Friction Campaign Refresh",
    description:
      "Roll out seasonal offers, festive campaigns, or fresh brand ads in minutes at a fraction of traditional printing and re-installation costs.",
    metric: "Minutes to Update",
    icon: RefreshCw,
  },
  {
    id: "spatial-ar",
    title: "3D/AR Spatial Visualizer",
    description:
      "Preview your ad creative on a digital standee before launch, or inspect exact standee placement inside a venue.",
    icon: Box,
  },
];

export default function TechnologySection() {
  const [gifError, setGifError] = useState(false);
  const [activeTab, setActiveTab] = useState("receipt"); // 'receipt' | 'visualizer'

  const hasCloudinaryGif =
    !gifError &&
    !CLOUDINARY_ASSETS.standeeArPreview.includes("YOUR_CLOUD_NAME");

  return (
    <section
      id="technology"
      className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Engineering Stack & 4 Moat Pillars */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
              <Cpu className="h-3.5 w-3.5" />
              <span>PROPRIETARY ADTECH INFRASTRUCTURE</span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Software-Verified Trust in the Physical World.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Traditional outdoor media runs on guesswork. MARCKON pairs
              commercial-grade standees with full-stack cloud telemetry so every
              rupee spent is auditable, measurable, and remotely controllable.
            </p>

            {/* 2x2 Feature List */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {techFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.id}
                    className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs transition hover:border-indigo-200"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3.5 text-sm font-bold text-[#0F172A]">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* 3D/AR Visualizer Action */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_INFO.visualizerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                <span>Launch 3D/AR Spatial Visualizer</span>
                <ArrowUpRight className="h-4 w-4 text-indigo-300" />
              </a>
              <span className="font-mono text-xs text-slate-500">
                No app install required
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Proof-of-Play Receipt & 3D/AR Preview Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card">
              {/* Top Window Header + Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-[#F8FAFC] px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#0F172A]">
                  <Terminal className="h-4 w-4 text-[#4F46E5]" />
                  <span>MARCKON_TELEMETRY_V1</span>
                </div>

                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("receipt")}
                    className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition ${
                      activeTab === "receipt"
                        ? "bg-[#4F46E5] text-white"
                        : "text-slate-600 hover:text-[#0F172A]"
                    }`}
                  >
                    Proof-of-Play Log
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("visualizer")}
                    className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition ${
                      activeTab === "visualizer"
                        ? "bg-[#4F46E5] text-white"
                        : "text-slate-600 hover:text-[#0F172A]"
                    }`}
                  >
                    3D/AR Preview
                  </button>
                </div>
              </div>

              {/* Tab 1: Cryptographic Proof-of-Play Receipt */}
              {activeTab === "receipt" ? (
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <div>
                        <p className="text-xs font-bold text-[#0F172A]">
                          Playback Verified & Logged
                        </p>
                        {/* <p className="font-mono text-[11px] text-slate-600">
                          Zero-Competitor Loop Lock: ACTIVE
                        </p> */}
                      </div>
                    </div>
                    <span className="rounded-md bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 shadow-2xs">
                      ONLINE · 99.6%
                    </span>
                  </div>

                  {/* Structured Telemetry Payload */}
                  <div className="mt-5 rounded-xl border border-slate-200 bg-[#0F172A] p-5 font-mono text-xs leading-relaxed text-slate-200">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-[11px] text-slate-400">
                      <span>PLAYBACK_RECEIPT.JSON</span>
                      <span className="text-indigo-400">TIMESTAMPED LOGS</span>
                    </div>
                    <pre className="mt-3 overflow-x-auto text-[11px] sm:text-xs">
                      {`{
  "cluster_context": "FITNESS_AND_WELLNESS",
  "exclusivity_lock": "CATEGORY_EXCLUSIVE",
  "slot_duration_sec": 15,
  "cms_uptime": "99.5%+",
  "verification_mode": "LIVE_MOBILE_STREAM",
  "daily_play_count": "480",
  "status": "VERIFIED_PLAYBACK"
}`}
                    </pre>
                  </div>

                  {/* Bottom Telemetry Strip */}
                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-center">
                    <div className="rounded-lg bg-[#F8FAFC] p-2.5">
                      <p className="font-mono text-[10px] uppercase text-slate-400">
                        Sync Latency
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-[#0F172A]">
                        2.0 sec
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F8FAFC] p-2.5">
                      <p className="font-mono text-[10px] uppercase text-slate-400">
                        Creative Swap
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-[#0F172A]">
                        Instant OTA
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F8FAFC] p-2.5">
                      <p className="font-mono text-[10px] uppercase text-slate-400">
                        Ad Fraud
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-[#4F46E5]">
                        0% Guaranteed
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Tab 2: 3D/AR Spatial Visualizer Preview */
                <div className="p-6 sm:p-7">
                  <div className="relative flex h-72 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 via-indigo-50/60 to-slate-100 p-6 text-center">
                    {hasCloudinaryGif ? (
                      <img
                        src={CLOUDINARY_ASSETS.standeeArPreview}
                        alt="MARCKON 3D/AR Spatial Standee Visualizer"
                        onError={() => setGifError(true)}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    ) : (
                      <>
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-200 bg-white text-[#4F46E5] shadow-sm">
                          <Box className="h-7 w-7" />
                        </div>
                        <p className="mt-4 text-sm font-bold text-[#0F172A]">
                          Interactive 3D & Augmented Reality Standee Preview
                        </p>
                        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-600">
                          Inspect full-scale standee proportions and spatial fit
                          in real time.
                        </p>
                        <a
                          href={CONTACT_INFO.visualizerUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4338CA]"
                        >
                          <span>Open 3D/AR Visualizer</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
