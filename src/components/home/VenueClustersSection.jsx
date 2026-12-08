import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Dumbbell,
  Stethoscope,
  Coffee,
  Building2,
  Clock,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { CLOUDINARY_ASSETS } from "../../config/cloudinary";

const venueClusters = [
  {
    id: "fitness",
    title: "Fitness & Wellness",
    venues: "Premium Gyms, Health Clubs & Yoga Studios",
    dwellTime: "45–60 min dwell",
    mindset: "Goal-driven, health-conscious & routine repeat visitors",
    bestFor: [
      "Nutrition & Supplements",
      "Activewear",
      "Fitness Events",
      "Meal Prep",
    ],
    image: CLOUDINARY_ASSETS.clusterFitness,
    icon: Dumbbell,
    accentBg: "from-indigo-50 via-slate-50 to-blue-50",
  },
  {
    id: "healthcare",
    title: "Healthcare & Clinics Lounges",
    venues: "Hospitals, Clinics & Diagnostic Centers",
    dwellTime: "30–50 min dwell",
    mindset: "High-trust environment with attentive, seated waiting periods",
    bestFor: ["Pharmacies", "Health Insurance", "Diagnostics", "Wellness"],
    image: CLOUDINARY_ASSETS.clusterHealthcare,
    icon: Stethoscope,
    accentBg: "from-sky-50 via-slate-50 to-indigo-50",
  },
  {
    id: "cafes",
    title: "Cafés, Restaurants & Social Spaces",
    venues: "Specialty Coffee Shops & Social Lounges",
    dwellTime: "35–60 min dwell",
    mindset: "Relaxed social & work sessions with high visual recall",
    bestFor: [
      "Fintech & Apps",
      "D2C Lifestyle",
      "Local Events",
      "EdTech & Learning",
    ],
    image: CLOUDINARY_ASSETS.clusterCafe,
    icon: Coffee,
    accentBg: "from-amber-50/70 via-slate-50 to-indigo-50/60",
  },
  {
    id: "lobbies",
    title: "Retail & Commercial Lobbies",
    venues: "Supermarkets, Corporate Hubs & Co-Working",
    dwellTime: "25–45 min dwell",
    mindset: "Regular shoppers, daily professionals & decision-makers",
    bestFor: [
      "Real Estate",
      "Banking & Wealth",
      "Automobiles",
      "B2B Enterprise Services",
    ],
    image: CLOUDINARY_ASSETS.clusterLobby,
    icon: Building2,
    accentBg: "from-slate-100 via-slate-50 to-indigo-50/70",
  },
];

export default function VenueClustersSection() {
  const [failedImages, setFailedImages] = useState({});

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header (Demo Copy — Pass 1) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
              <Layers className="h-3.5 w-3.5" />
              <span>CONTEXTUAL VENUE CLUSTERS</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Right Screen. Right Mindset. Right Moment.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              Instead of broadcasting to random street traffic, MARCKON groups
              indoor smart standees into sector-specific clusters where your
              audience is already primed to engage.
            </p>
          </div>

          <Link
            to="/advertise"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#4F46E5] transition hover:text-[#4338CA]"
          >
            <span>Explore Contextual Matching Matrix</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2x2 Architectural Cluster Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {venueClusters.map((cluster) => {
            const Icon = cluster.icon;
            const showFallback =
              failedImages[cluster.id] ||
              cluster.image.includes("YOUR_CLOUD_NAME");

            return (
              <div
                key={cluster.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-cardHover"
              >
                {/* Top Visual Slot (Cloudinary Image or Clean Architectural Placeholder) */}
                <div className="relative aspect-[21/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                  {!showFallback ? (
                    <img
                      src={cluster.image}
                      alt={cluster.alt}
                      loading="lazy"
                      onError={() => handleImageError(cluster.id)}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-between bg-gradient-to-br ${cluster.accentBg} p-7`}
                    >
                      <div className="max-w-[230px]">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4F46E5]">
                          CLUSTER // {cluster.id.toUpperCase()}
                        </span>
                        <p className="mt-2 text-sm font-semibold text-[#0F172A]">
                          {cluster.venues}
                        </p>
                      </div>
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/90 text-[#4F46E5] shadow-sm">
                        <Icon className="h-8 w-8" />
                      </div>
                    </div>
                  )}

                  {/* Dwell Time Pill */}
                  <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 font-mono text-xs font-semibold text-[#0F172A] shadow-2xs backdrop-blur-xs">
                    <Clock className="h-3.5 w-3.5 text-[#4F46E5]" />
                    <span>{cluster.dwellTime}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#0F172A]">
                          {cluster.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          {cluster.venues}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {cluster.mindset}
                    </p>
                  </div>

                  {/* Ideal Brand Categories */}
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Ideal Brand Fit
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {cluster.bestFor.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200/90 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
