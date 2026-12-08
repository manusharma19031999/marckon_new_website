import { Mail, Phone, ArrowUpRight, Sparkles } from "lucide-react";
import { CLOUDINARY_ASSETS, CONTACT_INFO } from "../../config/cloudinary";

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
    </svg>
  );
}

const directChannels = [
  {
    label: "WhatsApp Desk",
    detail: "Fastest reply · Under 1 hr",
    value: "Chat on WhatsApp",
    href: CONTACT_INFO.whatsappUrl,
    icon: WhatsAppIcon,
    external: true,
    iconStyle: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80",
  },
  {
    label: "Email Support",
    detail: "Campaigns & partnerships",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    icon: Mail,
    external: false,
    iconStyle: "bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-indigo-200/80",
  },
  {
    label: "Call Us",
    detail: "Mon–Sat · 10 AM – 7 PM IST",
    value: CONTACT_INFO.phone,
    href: `tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`,
    icon: Phone,
    external: false,
    iconStyle: "bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-indigo-200/80",
  },
];

export default function ContactHeroSection() {
  const studioImg = CLOUDINARY_ASSETS.contactHeroStudio;
  const hasStudioImg = Boolean(studioImg) && !studioImg.includes("YOUR_");

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-8 pb-14 sm:pt-12 sm:pb-16">
      {/* Subtle Architectural Blueprint Line Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] [background-size:44px_44px] opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Cols: Editorial Copy & Social Links */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-[#F8FAFC] px-3.5 py-1.5 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#4F46E5]" />
              <span className="text-xs font-semibold tracking-wide text-slate-700">
                Contact Us
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:leading-[1.12]">
              Let’s Talk About Your Brand, Venue, or{" "}
              <span className="text-[#4F46E5]">Next Campaign.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Have a question about contextual digital standees in Jaipur,
              hosting a screen in your venue, or exploring a partnership? Reach
              our team directly through any channel below.
            </p>

            {/* Company LinkedIn & Instagram Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#4F46E5]"
                  aria-hidden="true"
                >
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 text-[#4F46E5]"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Right 6 Cols: Studio Visual Backdrop + Layered Direct Channel Stack */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-4 shadow-card sm:p-6">
              {hasStudioImg && (
                <div className="mb-4 overflow-hidden rounded-2xl border border-slate-200/80">
                  <img
                    src={studioImg}
                    alt="MARCKON Jaipur Operations Studio"
                    className="h-44 w-full object-cover sm:h-52"
                  />
                </div>
              )}

              <div className="space-y-3">
                {directChannels.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 transition hover:border-indigo-200 hover:shadow-2xs sm:px-5"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#0F172A] sm:text-sm">
                              {item.label}
                            </span>
                            <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
                              · {item.detail}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-[#4F46E5] sm:text-sm">
                            {item.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F46E5]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
