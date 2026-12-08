import { Dumbbell, Coffee, Stethoscope, Building2, Layers } from "lucide-react";

const clusterOptions = [
  {
    id: "fitness",
    name: "Fitness & Wellness",
    dwellTime: "45–60 min avg. dwell",
    audience: "Health-conscious members, trainers, active consumers",
    bestFor: "Nutrition, sportswear, diagnostics, grooming, fintech",
    icon: Dumbbell,
  },
  {
    id: "cafes",
    name: "Specialty Cafés & QSR",
    dwellTime: "30–50 min avg. dwell",
    audience: "Young professionals, creators, students, urban diners",
    bestFor: "Fintech apps, D2C lifestyle, entertainment, edtech",
    icon: Coffee,
  },
  {
    id: "healthcare",
    name: "Clinics & Healthcare Lounges",
    dwellTime: "20–40 min avg. dwell",
    audience: "Families, patients, caregivers in calm waiting areas",
    bestFor: "Insurance, pharma, wellness, local family services",
    icon: Stethoscope,
  },
  {
    id: "corporate",
    name: "Supermarket & Corporate Lobbies",
    dwellTime: "Daily repeat impressions",
    audience: "Founders, executives, enterprise teams, decision-makers",
    bestFor: "Automotive, real estate, banking, B2B SaaS, coworking",
    icon: Building2,
  },
];

export default function ClusterSelectorSection({
  selectedClusters,
  setSelectedClusters,
}) {
  const toggleCluster = (clusterId) => {
    setSelectedClusters((prev) =>
      prev.includes(clusterId)
        ? prev.length > 1
          ? prev.filter((id) => id !== clusterId)
          : prev
        : [...prev, clusterId],
    );
  };

  return (
    <section className="bg-[#F8FAFC] pt-12 pb-6 sm:pt-16 sm:pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
            <Layers className="h-3.5 w-3.5" />
            <span>STEP 1 · PICK YOUR AUDIENCE CLUSTERS</span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Match Your Message to the Physical Mindset.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Select one or more venue clusters below to include them in your
            custom campaign brief.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clusterOptions.map((cluster) => {
            const Icon = cluster.icon;
            const isSelected = selectedClusters.includes(cluster.id);

            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => toggleCluster(cluster.id)}
                className={`flex flex-col justify-between rounded-2xl p-6 text-left transition-all ${
                  isSelected
                    ? "border-2 border-[#4F46E5] bg-white shadow-cardHover"
                    : "border-2 border-slate-200/80 bg-white/80 shadow-card hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isSelected
                          ? "bg-[#4F46E5] text-white"
                          : "bg-[#EEF2FF] text-[#4F46E5]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isSelected
                          ? "bg-[#EEF2FF] text-[#4F46E5]"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {isSelected ? "SELECTED" : "ADD"}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                    {cluster.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#4F46E5]">
                    {cluster.dwellTime}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {cluster.audience}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3">
                  <p className="font-mono text-[10px] uppercase text-slate-400">
                    Ideal Categories
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#0F172A]">
                    {cluster.bestFor}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Visual Step Connector linking Step 1 -> Step 2 */}
        <div className="mt-6 flex items-center gap-3">
          <div className="h-7 w-0.5 bg-indigo-300 ml-5" />
          <span className="font-mono text-[11px] font-medium text-slate-500">
            Selected clusters sync automatically to Step 2 below
          </span>
        </div>
      </div>
    </section>
  );
}
