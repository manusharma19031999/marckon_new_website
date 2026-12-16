import { MapPin, Leaf, ShieldCheck } from "lucide-react";

export default function AboutHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-14 pb-16 sm:pt-20 sm:pb-24">
      {/* Subtle Ambient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-indigo-100/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left 7 Cols: Editorial Headline */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-[#F8FAFC] px-4 py-1.5 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
              <span className="text-xs font-semibold tracking-wide text-slate-700">
                Our Story
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:leading-[1.14]">
              Reimagining Offline Brand Presence -{" "}
              <span className="text-[#4F46E5]">Smarter,</span>{" "}
              <span className="text-emerald-700">Greener,</span>{" "}
              <span className="text-[#4F46E5]">
                and Built for Real Attention.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Founded in Jaipur in 2026, MARCKON bridges real-world dwell time
              with cloud-connected digital screens - helping businesses of every
              size connect with genuine local audiences without single-use
              plastic waste or inflated ad spend.
            </p>
          </div>

          {/* Right 5 Cols: Editorial Manifesto Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 shadow-card sm:p-8">
              <p
                style={{ fontFamily: "'Caveat', cursive" }}
                className="text-2xl font-bold text-[#4F46E5]"
              >
                “Great ads shouldn’t interrupt feeds or pollute landfills.”
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-200/80 pt-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#4F46E5] shadow-2xs">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">
                      Born in Jaipur, Built to Scale
                    </p>
                    <p className="text-xs text-slate-500">
                      Curated indoor clusters across gyms, cafés & clinics
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-2xs">
                    <Leaf className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">
                      100% Plastic-Flex Free Signage
                    </p>
                    <p className="text-xs text-slate-500">
                      Zero hazardous single-use PVC vinyl waste
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#4F46E5] shadow-2xs">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">
                      Verifiable Proof-of-Play
                    </p>
                    <p className="text-xs text-slate-500">
                      Cloud telemetry + 3D/AR pre-launch visualization
                    </p>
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
