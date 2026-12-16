import { Telescope, Target } from "lucide-react";

export default function VisionMissionSection() {
  return (
    <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Vision Card — Cohesive Light Surface with Royal Indigo Accent */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/90 border-t-4 border-t-[#4F46E5] bg-gradient-to-br from-[#EEF2FF]/55 via-white to-white p-8 shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-[#EEF2FF]/80 blur-2xl"
            />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
                  <Telescope className="h-3.5 w-3.5" />
                  <span>OUR VISION</span>
                </div>

                <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  India’s Most Trusted Contextual Offline Media Network.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  We envision a future where every high-dwell indoor commercial
                  space seamlessly connects businesses with attentive local
                  audiences - effortlessly, sustainably, and with complete
                  digital transparency.
                </p>
              </div>
            </div>
          </div>

          {/* Mission Card — Matching Light Surface with Complementary Emerald-Slate Accent */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/90 border-t-4 border-t-emerald-600 bg-gradient-to-br from-emerald-50/45 via-white to-white p-8 shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-emerald-200 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-emerald-50/90 blur-2xl"
            />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1 font-mono text-xs font-semibold text-emerald-700">
                  <Target className="h-3.5 w-3.5" />
                  <span>OUR MISSION</span>
                </div>

                <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  Affordable Reach, Zero Plastic Waste & Passive Space Income.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  To democratize physical brand visibility for every business
                  category, eliminate hazardous single-use print and vinyl flex
                  waste from landfills, and turn idle 2×2 sq. ft. indoor corners
                  into guaranteed monthly passive rent for venue owners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
