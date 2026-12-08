import { Link } from "react-router-dom";
import { ArrowRight, Building2, Megaphone } from "lucide-react";

export default function AboutCtaSection() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-7 shadow-card sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              BE PART OF THE NETWORK
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Ready to Grow Your Brand <span className="text-rose-600">or</span>
              <br />
              Monetize Your Idle Venue Space?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Launch a zero-waste contextual ad campaign across Jaipur or turn 4
              sq. ft. of unused lobby space into recurring monthly rent.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3.5 lg:mt-0 lg:shrink-0">
            <Link
              to="/advertise"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA]"
            >
              <Megaphone className="h-4 w-4" />
              <span>Advertise With Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/#become-a-host"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:border-[#4F46E5] hover:text-[#4F46E5]"
            >
              <Building2 className="h-4 w-4 text-[#4F46E5]" />
              <span>Become a Venue Host</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
