import { CLOUDINARY_ASSETS } from "../../config/cloudinary";

const chapters = [
  {
    number: "01",
    emoji: "💸",
    sketchTag: "Chapter 01 · The Online Ad Trap",
    title: "Everyone Chased Clicks - While Brands Burned Budget & Time",
    story:
      "When the entire market rushed toward online ads, customer acquisition costs skyrocketed. We watched brands pour endless money, time, and creative effort into crowded digital feeds - only to be scrolled past in milliseconds without ever reaching their real local buyers.",
    sketchQuote:
      "“High ad spend, exhausting algorithms - and zero guaranteed local attention.”",
    imageKey: "aboutStoryCh1",
    bgTint: "from-indigo-50/70 via-white to-slate-50/80",
  },
  {
    number: "02",
    emoji: "🌍",
    sketchTag: "Chapter 02 · The Plastic & Print Crisis",
    title: "Traditional Offline Ads Were Costly & Polluted Landfills",
    story:
      "Stepping back into traditional offline advertising brought a different problem: steep printing costs, slow vendor turnaround, and mountains of single-use vinyl and plastic flex banners that pollute our environment and end up in landfills every single year.",
    sketchQuote:
      "“Every static banner printed today becomes hazardous landfill waste tomorrow.”",
    imageKey: "aboutStoryCh2",
    bgTint: "from-emerald-50/60 via-white to-slate-50/80",
  },
  {
    number: "03",
    emoji: "💡",
    sketchTag: "Chapter 03 · The MARCKON Spark",
    title: "Smart, Zero-Waste Screens That Reach Your Actual Audience",
    story:
      "That gap sparked MARCKON. Instead of wasteful static posters or noisy online feeds, we place cloud-connected vertical digital standees inside high-dwell venues - allowing businesses of every category and budget to reach real audiences with instant updates and zero plastic waste.",
    sketchQuote:
      "“Affordable for local startups & enterprises alike - 100% paper & plastic free.”",
    imageKey: "aboutStoryCh3",
    bgTint: "from-indigo-50/80 via-white to-indigo-50/30",
  },
  {
    number: "04",
    emoji: "🏢",
    sketchTag: "Chapter 04 · Unlocking Idle Real Estate",
    title: "Turning Vacant Indoor Corners Into Passive Monthly Income",
    story:
      "At the same time, we noticed gyms, cafés, clinics, and commercial lobbies had prime 2×2 sq. ft. corners sitting completely unused. By partnering with venue hosts to monetize that idle indoor real estate with guaranteed monthly rentand a 100% competitor-free guarantee - everyone wins.",
    sketchQuote:
      "“Idle floor space becomes passive rent - with zero competing brands ever.”",
    imageKey: "aboutStoryCh4",
    bgTint: "from-slate-100/70 via-white to-indigo-50/50",
  },
];

export default function OriginStorySection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-16 pb-12 sm:pt-20 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
            OUR ORIGIN STORY
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Why We Decided to Start MARCKON
          </h2>
          <p
            style={{ fontFamily: "'Caveat', cursive" }}
            className="mt-2 text-2xl font-bold text-[#4F46E5] sm:text-3xl"
          >
            Four real-world observations that shaped our mission ✨
          </p>
        </div>

        {/* 4 Alternating Chapters */}
        <div className="relative mt-14 space-y-10 sm:space-y-14">
          {chapters.map((chapter, index) => {
            const imgSrc = CLOUDINARY_ASSETS[chapter.imageKey];
            const hasValidImage = Boolean(imgSrc) && !imgSrc.includes("YOUR_");
            const isReversed = index % 2 === 1;

            return (
              <article
                key={chapter.number}
                className={`relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br ${chapter.bgTint} p-6 shadow-card transition duration-300 hover:border-indigo-200 sm:p-10`}
              >
                {/* Faint Atmospheric Chapter Background Texture */}
                {hasValidImage && (
                  <img
                    src={imgSrc}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.07] mix-blend-multiply"
                  />
                )}

                <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-xl shadow-2xs ring-1 ring-slate-200/80">
                        {chapter.emoji}
                      </span>
                      <span
                        style={{ fontFamily: "'Caveat', cursive" }}
                        className="text-2xl font-bold tracking-wide text-[#4F46E5]"
                      >
                        {chapter.sketchTag}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                      {chapter.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {chapter.story}
                    </p>

                    {/* Handwritten Sketch Callout Box */}
                    <div className="mt-6 rounded-2xl border border-dashed border-indigo-300/80 bg-white/85 px-5 py-3.5 backdrop-blur-xs">
                      <p
                        style={{ fontFamily: "'Caveat', cursive" }}
                        className="text-xl font-bold text-[#0F172A] sm:text-2xl"
                      >
                        {chapter.sketchQuote}
                      </p>
                    </div>
                  </div>

                  {/* Illustration Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-2xs">
                      {hasValidImage ? (
                        <img
                          src={imgSrc}
                          alt={chapter.title}
                          loading="lazy"
                          className="aspect-[4/3] w-full rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl bg-[#F8FAFC] p-6 text-center">
                          <span className="text-4xl">{chapter.emoji}</span>
                          <p className="mt-2 font-mono text-xs text-slate-500">
                            Chapter {chapter.number} Visual
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
