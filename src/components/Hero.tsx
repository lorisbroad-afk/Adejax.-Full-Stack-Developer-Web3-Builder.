import { motion } from "framer-motion";
import { skills } from "../data";

const marqueeSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Solidity",
  "Ethers.js",
  "PostgreSQL",
  "OpenAI",
  "LangChain",
  "Tailwind",
  "Three.js",
  "Foundry",
  "Docker",
  "AWS",
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 md:pt-44 pb-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="blob bg-blue-600 w-[600px] h-[600px] -top-40 -left-40" />
      <div className="blob bg-indigo-600 w-[500px] h-[500px] top-40 right-0" />
      <div className="blob bg-fuchsia-600 w-[400px] h-[400px] bottom-0 left-1/3 opacity-20" />

      <div className="relative max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-sm text-white/80 font-medium">
                Available for new projects — Q2 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
            >
              Hi, I'm <span className="text-gradient">Adejax</span>.
              <br />
              <span className="text-white">Full-Stack Developer</span>
              <br />
              <span className="text-gradient">&amp; Web3 Builder.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-7 text-lg md:text-xl text-white/65 max-w-xl leading-relaxed"
            >
              I build websites, web applications, AI tools, and blockchain
              solutions that help businesses grow. Clean code, fast performance,
              scalable architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#portfolio"
                className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-[0_20px_60px_-15px_rgba(59,130,246,0.7)] transition"
              >
                View My Work
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 glass glass-border hover:bg-white/8 text-white font-semibold px-7 py-3.5 rounded-xl transition"
              >
                <span className="w-2 h-2 rounded-full bg-green-400" />
                Hire Me
              </a>
              <a
                href="/adejax-cv.pdf"
                download
                className="inline-flex items-center gap-2 text-white/70 hover:text-white font-medium px-4 py-3.5 rounded-xl transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download CV
              </a>
            </motion.div>

            {/* Skills pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-12 flex flex-wrap gap-2"
            >
              {Object.entries(skills).slice(0, 3).map(([cat, items]) => (
                <div key={cat} className="flex items-center gap-2">
                  <span className="text-xs text-blue-400 font-mono uppercase tracking-wider">
                    {cat}:
                  </span>
                  {items.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-white/70 border border-white/10"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Avatar */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative mx-auto max-w-md"
            >
              {/* Glow ring */}
              <div className="absolute -inset-6 bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-transparent rounded-[2.5rem] blur-2xl" />
              
              {/* Floating code cards */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-8 z-20 glass glass-border rounded-xl px-4 py-3 shadow-xl hidden md:block"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <code className="text-xs font-mono text-white/90">
                  <span className="text-fuchsia-400">const</span>{" "}
                  <span className="text-blue-300">ship</span> ={" "}
                  <span className="text-emerald-300">()=&gt;</span> 🚀
                </code>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-6 z-20 glass glass-border rounded-xl px-4 py-3 shadow-xl hidden md:block"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⛓️</span>
                  <div>
                    <div className="text-[10px] text-white/50 font-mono uppercase">
                      Solidity audit
                    </div>
                    <div className="text-xs text-emerald-400 font-semibold">
                      0 vulnerabilities
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="relative glass-strong rounded-[2rem] p-2 glass-border">
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden">
                  <img
                    src="/images/avatar.jpg"
                    alt="Adejax — Full-Stack Developer"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent" />

                  {/* Status badge */}
                  <div className="absolute bottom-4 left-4 right-4 glass-strong rounded-xl px-4 py-3 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white">Adejax</div>
                      <div className="text-xs text-blue-400 font-mono">
                        @adejax · Full-Stack
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-white/50">Location</div>
                      <div className="text-sm text-white font-medium">Remote 🌍</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Marquee */}
        <div className="mt-20 md:mt-28 relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#05060A] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#05060A] to-transparent z-10 pointer-events-none" />
          <div className="flex overflow-hidden py-4 border-y border-white/5">
            <div className="flex gap-12 animate-marquee whitespace-nowrap">
              {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
                <span
                  key={i}
                  className="text-3xl md:text-4xl font-display font-bold text-white/15 hover:text-white/40 transition"
                >
                  {s} <span className="text-blue-500/40">·</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
