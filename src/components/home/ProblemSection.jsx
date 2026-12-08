import {
  Building2,
  Smartphone,
  ShieldCheck,
  XCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const comparisons = [
  {
    id: "billboards",
    badge: "LEGACY OOH",
    title: "Static Billboards",
    subtitle: "High minimums, zero targeting, and unverified offline spend.",
    icon: Building2,
    isFeatured: false,
    points: [
      "₹1L+ monthly minimums gate out SMBs and startups",
      "Broad, untargeted roadside reach with 2-second glance times",
      "Recurring flex printing waste and slow manual creative swaps",
      "Offline black box with zero verifiable playback proof",
    ],
  },
  {
    id: "social",
    badge: "DIGITAL FEED ADS",
    title: "Social Media Ads",
    subtitle: "Saturated feeds, rising CAC, and instant scroll-past fatigue.",
    icon: Smartphone,
    isFeatured: false,
    points: [
      "Hyper-crowded feeds where users skip ads in under 1.5 seconds",
      "Escalating customer acquisition costs (CAC) eating into margins",
      "Banner blindness and low brand-trust recall in noisy timelines",
      "Competing side-by-side against direct rivals in the same feed",
    ],
  },
  {
    id: "marckon",
    badge: "THE MARCKON STANDARD",
    title: "MARCKON Contextual DOOH",
    subtitle: "Software-verified indoor screens matched to audience mindset.",
    icon: ShieldCheck,
    isFeatured: true,
    points: [
      "Up to 85% lower entry cost than traditional static billboards",
      "Captive 30–60 min dwell times inside gyms, clinics, and cafés",
      "Strict category exclusivity — zero competitors on your host screen",
      "Cryptographic Proof-of-Play logs & live mobile ad verification",
    ],
  },
];

export default function ProblemSection() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header (Demo Copy — Pass 1) */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1 font-mono text-xs font-medium text-slate-600">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
            <span>THE ADVERTISING BOTTLENECK</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Why Traditional OOH & Social Ads Fail Today
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Growing brands are trapped between overpriced offline billboards
            with zero accountability and saturated digital feeds with shrinking
            attention spans.
          </p>
        </div>

        {/* 3-Column Comparison Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {comparisons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`relative flex flex-col rounded-2xl p-7 transition-all sm:p-8 ${
                  item.isFeatured
                    ? "border-2 border-[#4F46E5] bg-[#F8FAFC] shadow-cardHover"
                    : "border border-slate-200/90 bg-[#F8FAFC]/70 shadow-card"
                }`}
              >
                {/* Top Row: Badge + Icon */}
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider ${
                      item.isFeatured
                        ? "bg-[#4F46E5] text-white"
                        : "border border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      item.isFeatured
                        ? "bg-[#EEF2FF] text-[#4F46E5]"
                        : "border border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="mt-6 text-xl font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.subtitle}
                </p>

                <div className="my-6 h-px w-full bg-slate-200/80" />

                {/* Bullet Points */}
                <ul className="flex-1 space-y-3.5">
                  {item.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      {item.isFeatured ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span
                        className={
                          item.isFeatured
                            ? "font-medium text-[#0F172A]"
                            : "text-slate-600"
                        }
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
