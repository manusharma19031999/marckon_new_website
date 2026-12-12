import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight, Lock } from "lucide-react";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Advertise", to: "/advertise" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleHostScroll = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === "/") {
      document
        .getElementById("become-a-host")
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#become-a-host");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Wordmark */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] font-mono text-sm font-bold text-white shadow-sm">
            M
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[#0F172A]">
            MARCKON
          </span>
        </Link>

        {/* Center: Primary Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#4F46E5] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#4F46E5]"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Portal Login + Dual CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://app.marckon.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-[#4F46E5]"
          >
            <Lock className="h-3.5 w-3.5" />
            Campaign Portal
          </a>
          <a
            href="/#become-a-host"
            onClick={handleHostScroll}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] shadow-2xs transition hover:border-slate-300 hover:bg-slate-50"
          >
            Host a Screen
          </a>
          <Link
            to="/advertise#campaign-brief"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338CA]"
          >
            Launch Campaign
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold ${
                    isActive ? "bg-[#EEF2FF] text-[#4F46E5]" : "text-slate-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <a
              href="https://app.marckon.com"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-between rounded-lg border border-indigo-100 bg-[#EEF2FF]/60 px-3 py-2.5 text-sm font-semibold text-[#4F46E5]"
            >
              <span className="inline-flex items-center gap-2">
                <Lock className="h-4 w-4" />
                Advertiser Campaign Portal
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="/#become-a-host"
                onClick={handleHostScroll}
                className="rounded-lg border border-slate-200 py-2.5 text-center text-sm font-semibold text-[#0F172A]"
              >
                Host a Screen
              </a>
              <Link
                to="/advertise#campaign-brief"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#4F46E5] py-2.5 text-center text-sm font-semibold text-white"
              >
                Launch Campaign
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
