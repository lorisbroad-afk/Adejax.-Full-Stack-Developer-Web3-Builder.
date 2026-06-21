export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 bg-black/30">
      <div className="max-w-7xl mx-auto px-5 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                <span className="text-white font-bold font-display">A</span>
              </div>
              <div>
                <div className="font-display font-bold text-white">Adejax</div>
                <div className="text-[10px] text-blue-400/80 font-mono uppercase tracking-widest">
                  Dev · Web3 · AI
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/55 max-w-sm leading-relaxed">
              Full-stack developer & Web3 builder. I help startups and businesses
              ship modern websites, AI tools, and blockchain solutions.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { label: "GitHub", href: "https://github.com", icon: "GH" },
                { label: "LinkedIn", href: "https://linkedin.com", icon: "LI" },
                { label: "X", href: "https://x.com", icon: "X" },
                { label: "Email", href: "mailto:hello@adejax.dev", icon: "@" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 grid place-items-center rounded-lg glass border border-white/10 text-white/70 hover:text-white hover:border-blue-500/40 transition text-xs font-mono"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-4">
              Navigate
            </div>
            <ul className="space-y-2.5 text-sm">
              {["About", "Services", "Portfolio", "Testimonials", "Blog", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-white/60 hover:text-white transition"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-4">
              Work
            </div>
            <ul className="space-y-2.5 text-sm">
              {["Website Development", "Web Applications", "AI Solutions", "Blockchain Development", "Smart Contract Audits"].map(
                (l) => (
                  <li key={l}>
                    <a href="#services" className="text-white/60 hover:text-white transition">
                      {l}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs text-white/40">
            © {year} Adejax. Crafted with ☕ and late-night commits.
          </div>
          <div className="flex items-center gap-5 text-xs text-white/40">
            <a href="#home" className="hover:text-white transition">Back to top ↑</a>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
