import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = links.map((l) => l.href.slice(1));
      for (const id of sections.slice().reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive("#" + id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className={`glass-strong rounded-2xl px-5 md:px-7 py-3 flex items-center justify-between transition-all ${
            scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" : ""
          }`}
        >
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
              <span className="text-white font-bold font-display text-lg">A</span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-400/0 to-white/20 opacity-0 group-hover:opacity-100 transition" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-white text-lg tracking-tight">
                Adejax
              </div>
              <div className="text-[10px] text-blue-400/80 font-mono uppercase tracking-widest">
                Dev · Web3 · AI
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  active === l.href
                    ? "text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {active === l.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/8 rounded-lg"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-semibold text-sm px-4 py-2 rounded-lg transition shadow-[0_10px_30px_-10px_rgba(59,130,246,0.6)]"
            >
              Hire Me
              <span aria-hidden>→</span>
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 grid place-items-center rounded-lg glass hover:bg-white/10 transition"
            >
              <span className="relative block w-5 h-0.5 bg-white">
                <span
                  className={`absolute left-0 w-5 h-0.5 bg-white transition-all ${
                    open ? "top-0 rotate-45" : "-top-1.5"
                  }`}
                />
                <span
                  className={`absolute left-0 w-5 h-0.5 bg-white transition-all ${
                    open ? "top-0 -rotate-45" : "top-1.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl p-3"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                    active === l.href
                      ? "bg-white/8 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 block text-center bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-sm px-4 py-3 rounded-lg"
              >
                Hire Me →
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
