import { Code2, Mail, User } from "lucide-react";
import { CLOUDINARY_ASSETS, CONTACT_INFO } from "../../config/cloudinary";

export default function FounderSection() {
  const portraitUrl = CLOUDINARY_ASSETS.founderPortrait;
  const hasPortrait = Boolean(portraitUrl) && !portraitUrl.includes("YOUR_");

  return (
    <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-card sm:p-10 lg:p-12">
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:gap-10">
            {/* Left Column: Portrait + Name + LinkedIn & Email Icons */}
            <div className="flex shrink-0 flex-col items-center text-center">
              <div className="h-32 w-32 overflow-hidden rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-[#EEF2FF] via-slate-100 to-indigo-100 shadow-sm sm:h-36 sm:w-36">
                {hasPortrait ? (
                  <img
                    src={portraitUrl}
                    alt="Manu Sharma - Founder of MARCKON"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-[#4F46E5]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-2xs">
                      <User className="h-6 w-6 text-[#4F46E5]" />
                    </div>
                    <span className="mt-1.5 font-mono text-[10px] font-semibold tracking-wider text-slate-500">
                      FOUNDER
                    </span>
                  </div>
                )}
              </div>

              <h3 className="mt-3.5 text-base font-extrabold tracking-tight text-[#0F172A]">
                Manu Sharma
              </h3>

              {/* Compact LinkedIn & Email Icon Links */}
              <div className="mt-2.5 flex items-center justify-center gap-2.5">
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Manu Sharma on LinkedIn"
                  title="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#4F46E5] transition hover:border-[#4F46E5] hover:bg-[#EEF2FF]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  aria-label="Email Manu Sharma"
                  title={CONTACT_INFO.email}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#4F46E5] transition hover:border-[#4F46E5] hover:bg-[#EEF2FF]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Editorial Title, Refined Narrative & Signature */}
            <div className="flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3 py-1 font-mono text-xs font-semibold text-[#4F46E5]">
                <Code2 className="h-3.5 w-3.5" />
                <span>ABOUT THE FOUNDER</span>
              </div>

              <h2 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Built With an Engineer’s Obsession for Simplicity & Proof.
              </h2>

              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                <p>
                  MARCKON was founded on a simple conviction: technology should
                  make the physical world smarter, more measurable, and more
                  efficient.
                </p>
                <p>
                  Before founding MARCKON in 2026, I worked as a Full-Stack
                  Software Engineer at{" "}
                  <span className="font-semibold text-[#0F172A]">
                    Accenture India
                  </span>
                  {""}, contributing to institutional IT infrastructure
                  projects. This experience shaped my engineering mindset around
                  precision, scalability, and practical innovation.
                </p>

                <p>
                  Recognizing the limitations of traditional outdoor
                  advertising, I founded MARCKON to combine commercial display
                  hardware, cloud telemetry, and 3D/AR technologies - making
                  physical advertising smarter, more connected, and measurable.
                </p>
                <p>
                  My mission is to bridge physical infrastructure with digital
                  intelligence, building practical solutions that deliver
                  measurable value.
                </p>
                <p>
                  <span className="font-semibold text-[#0F172A]">
                    Less complexity. More intelligence. Measurable impact.
                  </span>{" "}
                </p>
              </div>

              <p
                style={{ fontFamily: "'Caveat', cursive" }}
                className="mt-5 text-2xl font-bold text-[#4F46E5] sm:text-3xl"
              >
                - Founder, MARCKON
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
