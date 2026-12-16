const principles = [
  {
    index: "01",
    title: "Sustainability by Design 🌱",
    description:
      "Every cloud-updated digital loop replaces hundreds of single-use PVC vinyl banners and printed flyers - keeping offline brand growth clean and waste-free.",
  },
  {
    index: "02",
    title: "Radical Media Transparency 📊",
    description:
      "Offline advertising shouldn't rely on guesswork. Timestamped Proof-of-Play telemetry ensures advertisers pay strictly for verified screen playback.",
  },
  {
    index: "03",
    title: "Mutual Ecosystem Growth 🤝",
    description:
      "Engineered as a win-win: local and national brands get affordable contextual reach, while venue hosts earn passive monthly rent with zero rival ads.",
  },
];

export default function CoreValuesSection() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
            WHAT WE STAND FOR
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Three Principles Guiding Every Screen We Deploy
          </h2>
        </div>

        <div className="mt-10 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
          {principles.map((item) => (
            <div key={item.index} className="flex flex-col">
              <span className="font-mono text-3xl font-extrabold text-[#4F46E5]/30">
                {item.index}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
