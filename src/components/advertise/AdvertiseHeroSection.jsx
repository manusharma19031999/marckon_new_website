import { Sparkles, ArrowRight, Box } from "lucide-react";
import { CLOUDINARY_ASSETS, CONTACT_INFO } from "../../config/cloudinary";

export default function AdvertiseHeroSection() {
  const hasHeroBg =
    Boolean(CLOUDINARY_ASSETS.advertiseHeroBg) &&
    !CLOUDINARY_ASSETS.advertiseHeroBg.includes("YOUR_CLOUD_NAME");

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      {/* 3D Topographic Contour Background — Shifted down slightly to center the open pocket */}
      {hasHeroBg && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src={CLOUDINARY_ASSETS.advertiseHeroBg}
            alt=""
            className="h-full w-full object-cover object-[50%_62%] opacity-80"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.35)_60%,rgba(248,250,252,0.75)_100%)]" />
        </div>
      )}

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF]/90 px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5] backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>CONTEXTUAL INDOOR DOOH NETWORK</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            Advertise Where Your Customers Actually Dwell - Not Scroll Past.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Launch high-recall vertical video and display campaigns across
            curated gyms, specialty cafés, healthcare clinics, and corporate
            lobbies in Jaipur-backed by timestamped Proof-of-Play logs and
            instant remote creative updates.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#campaign-brief"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA]"
            >
              <span>Request Cluster Media Plan</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={CONTACT_INFO.visualizerUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-6 py-3.5 text-sm font-semibold text-[#0F172A] backdrop-blur-xs transition hover:border-[#4F46E5] hover:text-[#4F46E5]"
            >
              <Box className="h-4 w-4 text-[#4F46E5]" />
              <span>Preview Creative in 3D/AR</span>
            </a>
          </div>
        </div>

        {/* Full-Width Aligned Trust & Spec Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-2xs backdrop-blur-sm sm:grid-cols-4 sm:p-6">
          <div>
            <p className="font-mono text-xs uppercase text-slate-500">
              Creative Format
            </p>
            <p className="mt-1 text-base font-bold text-[#0F172A]">
              1080 × 1920 (9:16 HD)
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase text-slate-500">
              Standard Ad Slot
            </p>
            <p className="mt-1 text-base font-bold text-[#0F172A]">
              15-Sec High-Frequency Loop
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase text-slate-500">
              Creative Swaps
            </p>
            <p className="mt-1 text-base font-bold text-[#4F46E5]">
              Remote OTA in Minutes
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase text-slate-500">
              Audit & Reporting
            </p>
            <p className="mt-1 text-base font-bold text-[#0F172A]">
              Timestamped Play Logs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
