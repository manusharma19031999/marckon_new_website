import {
  Box,
  Upload,
  Smartphone,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { CONTACT_INFO } from "../../config/cloudinary";

const whyVisualizePoints = [
  "Check real-world font readability & colors before launching a campaign",
  "Verify how your 9:16 vertical creative frames on an actual standee screen",
  "Preview the standee's exact physical footprint inside your lobby or venue",
  "Zero guesswork - test designs freely in seconds right from your browser",
];

const howItWorksSteps = [
  {
    step: "STEP 01",
    title: "Open the Interactive 3D Standee",
    description:
      "Launch our web visualizer to inspect a true-to-proportion 3D MARCKON digital standee - rotate, zoom, and view the slim commercial frame from any angle.",
    icon: Box,
  },
  {
    step: "STEP 02",
    title: "Upload Your Ad Creative",
    description:
      "Upload your image or promotional graphic directly inside the tool and watch it appear live on the 3D standee screen in real time.",
    icon: Upload,
  },
  {
    step: "STEP 03",
    title: 'Tap "View in Your Room" (AR)',
    description:
      'Press "View in your room" on your phone to activate your camera and place the life-size standee right onto your floor - seeing how your ad looks in real life.',
    icon: Smartphone,
  },
];

export default function VisualizerGuideSection() {
  return (
    <section className="border-b border-slate-200/80 bg-[#F8FAFC] pt-12 pb-16 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-indigo-200/80 bg-white p-6 shadow-card sm:p-10 lg:p-12">
          {/* Top Split: Why Visualize + Interactive AR Callout */}
          <div className="grid items-center gap-8 border-b border-slate-200/80 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>3D & AUGMENTED REALITY EXPERIENCE</span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Why & How You Can Visualize Your Ad Before Going Live
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Never wonder how your creative will look on a physical screen.
                Our built-in 3D & AR Visualizer lets advertisers and venue hosts
                preview live creatives on a virtual standee - and place it
                inside any real room using a smartphone camera.
              </p>

              {/* Concise "Why Visualize" Bullets */}
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {whyVisualizePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Action Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0F172A] p-6 text-white sm:p-7">
                <p
                  style={{ fontFamily: "'Caveat', cursive" }}
                  className="text-2xl font-bold text-indigo-300"
                >
                  Try it right now—no app download needed! 📱
                </p>
                <h3 className="mt-2 text-lg font-bold sm:text-xl">
                  See Your Brand on a Life-Size MARCKON Standee in Seconds
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Open the 3D model, upload any ad creative, and tap{" "}
                  <span className="font-semibold text-white">
                    “View in your room”
                  </span>{" "}
                  on mobile to place it right beside you.
                </p>

                <a
                  href={CONTACT_INFO.visualizerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA]"
                >
                  <Box className="h-4 w-4" />
                  <span>Open 3D / AR Visualizer</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom 3-Step Visual Walkthrough */}
          <div className="mt-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              HOW THE VISUALIZER WORKS
            </p>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {howItWorksSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 transition hover:border-indigo-200 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold text-[#0F172A] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
