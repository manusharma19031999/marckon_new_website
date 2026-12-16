// const businessStages = [
//   {
//     id: "smb",
//     tag: "HYPER-LOCAL PRECISION",
//     title: "Local SMBs & Clinics",
//     subtitle:
//       "Own your immediate neighborhood without paying ₹1L+ billboard minimums or agency retainers.",
//     icon: Store,
//     featured: false,
//     ctaLabel: "Explore Hyper-Local",
//     ctaLink: "/advertise?tier=starter",
//     benefits: [
//       "Dominate high-footfall venues within your exact locality",
//       "Zero ₹1L+ traditional billboard lock-ins or printing waste",
//       "Launch instantly with single-venue or micro-cluster loops",
//     ],
//   },
//   {
//     id: "startup",
//     tag: "HIGH-INTENT GROWTH",
//     title: "Startups & D2C Brands",
//     subtitle:
//       "Escape rising social media CAC by capturing high-intent consumers where they already dwell.",
//     icon: Rocket,
//     featured: true,
//     ctaLabel: "Scale Your Brand",
//     ctaLink: "/advertise?tier=growth",
//     benefits: [
//       "Reach captive audiences in gym, café, and wellness clusters",
//       "Swap creatives remotely in real time for A/B offer testing",
//       "Build offline brand credibility at up to 85% lower OOH cost",
//     ],
//   },
//   {
//     id: "enterprise",
//     tag: "VERIFIED SCALE",
//     title: "Enterprises & Regional Leaders",
//     subtitle:
//       "Execute brand-safe, multi-cluster rollouts backed by cryptographic audit logs.",
//     icon: Building2,
//     featured: false,
//     ctaLabel: "Plan Enterprise Rollout",
//     ctaLink: "/advertise?tier=enterprise",
//     benefits: [
//       "Synchronized presence across multiple commercial verticals",
//       "Strict category exclusivity — zero competitors on your screens",
//       "Cryptographic Proof-of-Play receipts & live mobile verification",
//     ],
//   },
// ];

import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Store,
  Rocket,
  Building2,
  Check,
  ArrowRight,
  Users,
} from "lucide-react";

const businessStages = [
  {
    id: "smb",
    shortLabel: "SMBs & Clinics",
    tag: "HYPER-LOCAL PRECISION",
    title: "Local SMBs & Clinics",
    subtitle:
      "Own your immediate neighborhood with indoor digital standee ads - without ₹1L+ billboard minimums or agency lock-ins.",
    icon: Store,
    ctaLabel: "Explore Hyper-Local DOOH",
    ctaLink: "/advertise?tier=starter",
    benefits: [
      "Capture high-footfall audiences within your exact locality or pin code",
      "Bypass ₹1L+ static billboard retainers and recurring flex printing waste",
      "Launch instantly with contextual cluster loops to reach your highest-potential local customers at scale",
    ],
  },
  {
    id: "startup",
    shortLabel: "Startups & D2C",
    tag: "HIGH-INTENT GROWTH",
    title: "Startups & D2C Brands",
    subtitle:
      "Escape rising digital CAC & reach engaged audiences in high-dwell environments where consumers naturally spend time.",
    icon: Rocket,
    ctaLabel: "Scale Your Brand",
    ctaLink: "/advertise?tier=growth",
    benefits: [
      "Engage high-intent audiences across curated gym, café, and clinic clusters",
      "Remotely deliver exclusive vouchers, exciting offers, and new product launches directly to your audience",
      "Build offline brand recall at up to 85% lower cost than traditional OOH",
    ],
  },
  {
    id: "enterprise",
    shortLabel: "Enterprises",
    tag: "VERIFIED SCALE",
    title: "Enterprises & Regional Leaders",
    subtitle:
      "Execute brand-safe, multi-cluster indoor DOOH rollouts backed by Proof-of-Play audit logs.",
    icon: Building2,
    ctaLabel: "Plan Enterprise Rollout",
    ctaLink: "/advertise?tier=enterprise",
    benefits: [
      "Synchronize campaigns across multiple commercial verticals simultaneously",
      "Ensure brand safety by advertising exclusively in trusted commercial spaces instead of unpredictable ad networks.",
      "Tamper-evident Proof-of-Play receipts & live mobile playback verification",
    ],
  },
];

export default function AudienceSolutionsSection() {
  const [activeId, setActiveId] = useState("startup");
  const cardRefs = useRef({});

  const handleMobileTabClick = (id) => {
    setActiveId(id);
    const targetCard = cardRefs.current[id];
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const handleDesktopMouseEnter = (id) => {
    if (window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) {
      setActiveId(id);
    }
  };

  const handleDesktopMouseLeave = () => {
    if (window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) {
      setActiveId("startup");
    }
  };

  return (
    <section
      aria-labelledby="audience-solutions-heading"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
            <Users className="h-3.5 w-3.5" />
            <span>SOLUTIONS FOR EVERY STAGE</span>
          </div>
          <h2
            id="audience-solutions-heading"
            className="mt-4 text-zxl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            Indoor DOOH Advertising Built for Every Ambition.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Whether you are a neighborhood clinic, a fast-scaling D2C startup,
            or an established enterprise-MARCKON tailors contextual physical
            screen reach to your growth stage and media budget.
          </p>
        </div>

        {/* Mobile & Tablet Quick Stage Selector (< 1024px) — Highlights + Smooth-Scrolls to Card */}
        <div
          role="tablist"
          aria-label="Select business stage"
          className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1.5 lg:hidden"
        >
          {businessStages.map((stage) => {
            const isSelected = activeId === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleMobileTabClick(stage.id)}
                className={`rounded-lg px-2 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-[#4F46E5] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                {stage.shortLabel}
              </button>
            );
          })}
        </div>

        {/* 3-Column Responsive Cards */}
        <div
          onMouseLeave={handleDesktopMouseLeave}
          className="mt-8 grid gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-8"
        >
          {businessStages.map((stage) => {
            const Icon = stage.icon;
            const isActive = activeId === stage.id;

            return (
              <article
                key={stage.id}
                ref={(el) => {
                  cardRefs.current[stage.id] = el;
                }}
                onMouseEnter={() => handleDesktopMouseEnter(stage.id)}
                onClick={() => setActiveId(stage.id)}
                className={`flex scroll-mt-24 cursor-pointer flex-col justify-between rounded-2xl p-6 transition-all duration-300 sm:p-8 ${
                  isActive
                    ? "border-2 border-[#4F46E5] bg-[#F8FAFC] shadow-cardHover lg:-translate-y-1"
                    : "border-2 border-slate-200/80 bg-[#F8FAFC]/65 shadow-card"
                }`}
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider transition-colors duration-300 ${
                        isActive
                          ? "bg-[#4F46E5] text-white"
                          : "border border-slate-200 bg-white text-slate-600"
                      }`}
                    >
                      {stage.tag}
                    </span>
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isActive
                          ? "bg-[#EEF2FF] text-[#4F46E5]"
                          : "border border-slate-200 bg-white text-[#0F172A]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-5 text-xl font-bold text-[#0F172A] sm:mt-6">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {stage.subtitle}
                  </p>

                  <div className="my-5 h-px w-full bg-slate-200/80 sm:my-6" />

                  {/* Key Advantages */}
                  <ul className="space-y-3.5">
                    {stage.benefits.map((benefit, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                            isActive
                              ? "bg-[#4F46E5] text-white"
                              : "bg-[#EEF2FF] text-[#4F46E5]"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span className="font-medium text-[#0F172A]">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Link */}
                <div className="mt-7 pt-2 sm:mt-8">
                  <Link
                    to={stage.ctaLink}
                    onClick={(e) => {
                      if (
                        !isActive &&
                        window.matchMedia("(max-width: 1023px)").matches
                      ) {
                        e.preventDefault();
                        setActiveId(stage.id);
                      }
                    }}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-[#4F46E5] text-white shadow-sm hover:bg-[#4338CA]"
                        : "border border-slate-300 bg-white text-[#0F172A] hover:border-[#4F46E5] hover:text-[#4F46E5]"
                    }`}
                  >
                    <span>{stage.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
