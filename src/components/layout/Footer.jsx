import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { CONTACT_INFO } from "../../config/cloudinary";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] font-mono text-sm font-bold text-white">
                M
              </span>
              <span className="text-lg font-extrabold tracking-tight text-[#0F172A]">
                MARCKON
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Contextual Digital Out-of-Home (DOOH) AdTech network placing
              software-verified smart standees inside high-dwell commercial
              venue clusters.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 font-mono text-xs text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-[#4F46E5]" />
              Jaipur, Rajasthan, India
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#4F46E5]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/advertise" className="hover:text-[#4F46E5]">
                  Advertise
                </Link>
              </li>
              <li>
                <a href="/#become-a-host" className="hover:text-[#4F46E5]">
                  Become a Host
                </a>
              </li>
              <li>
                <a href="/#technology" className="hover:text-[#4F46E5]">
                  Proof-of-Play Tech
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Tools */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Company & Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#4F46E5]">
                  About MARCKON
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#4F46E5]">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="https://app.marckon.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#4F46E5] hover:underline"
                >
                  Campaign Portal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.visualizerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#4F46E5] hover:underline"
                >
                  3D/AR Visualizer
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
              Direct Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#4F46E5]"
                >
                  <Mail className="h-4 w-4 text-slate-400" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#4F46E5]"
                >
                  <Phone className="h-4 w-4 text-slate-400" />
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-4 pt-2 font-medium text-slate-700">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#4F46E5]"
                >
                  WhatsApp
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#4F46E5]"
                >
                  Instagram
                </a>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#4F46E5]"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MARCKON. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
