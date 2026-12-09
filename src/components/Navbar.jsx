import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/useTheme.js";

const links = [
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-4 left-0 z-50 w-full px-4">
      <style>{`
        @keyframes neonBorderSpin {
          0% {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        .neon-orbit-layer {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 260%;
          aspect-ratio: 1 / 1;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            #22d3ee 45deg,
            #38bdf8 95deg,
            transparent 150deg,
            transparent 180deg,
            #e879f9 225deg,
            #c026d3 275deg,
            transparent 330deg,
            transparent 360deg
          );
          animation: neonBorderSpin 5s linear infinite;
          filter: blur(1px);
        }

        .glass-surface {
          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.09) 0%,
              rgba(255, 255, 255, 0.02) 45%,
              rgba(6, 13, 27, 0.62) 100%
            );
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            inset 0 -1px 0 rgba(255, 255, 255, 0.04);
        }
      `}</style>

      {/* Rotating Cyan + Magenta/Purple Neon Pill Border */}
      <div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-full p-[2px]"
        style={{
          boxShadow:
            "0 0 18px rgba(34, 211, 238, 0.35), 0 0 24px rgba(232, 121, 249, 0.28)",
        }}
      >
        <div className="neon-orbit-layer pointer-events-none" />

        {/* Frosted Smoked-Glass Pill */}
        <nav className="glass-surface relative z-10 flex h-12 w-full items-center justify-between rounded-full bg-[#060d1b]/55 px-5 text-slate-100 backdrop-blur-xl backdrop-saturate-150">
          {/* Brand / Logo */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-1 text-sm font-extrabold tracking-wide text-white"
          >
            Levy Taiyaanhu<span className="text-cyan-400">.</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-5 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-xs text-slate-200/90 transition hover:text-cyan-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions (Contact Me + Theme Toggle + Mobile Menu Button) */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden rounded-full bg-cyan-400 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.45)] transition hover:bg-fuchsia-400 hover:text-slate-950 sm:inline-block"
            >
              Contact Me
            </a>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-100 backdrop-blur-md transition-all hover:border-fuchsia-400/60 hover:text-fuchsia-300"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            <button
              onClick={() => setOpen(!open)}
              className="p-1 text-slate-100 lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Glass Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-[1.5px] shadow-xl lg:hidden"
          >
            <div className="neon-orbit-layer pointer-events-none" />

            <ul className="glass-surface relative z-10 overflow-hidden rounded-[15px] bg-[#060d1b]/65 p-3 text-slate-100 backdrop-blur-xl backdrop-saturate-150">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10 hover:text-cyan-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-cyan-400 px-4 py-2.5 text-center text-sm font-semibold text-slate-950 transition-all hover:bg-fuchsia-400"
                >
                  Contact Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}