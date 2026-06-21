import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, categories } from "../data";
import { SectionHeader } from "./About";

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const activeProject = projects.find((p) => p.id === selected);

  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-5">
        <SectionHeader
          eyebrow="Portfolio"
          title={
            <>
              Selected <span className="text-gradient">work.</span>
            </>
          }
          subtitle="A hand-picked set of projects spanning Web3, AI, and modern web. Every one shipped to real users with measurable impact."
        />

        {/* Filters */}
        <div className="mt-12 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`relative px-4 py-2 rounded-lg text-sm font-medium transition ${
                active === c ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {active === c && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-blue-600/10 border border-blue-500/40 rounded-lg"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="tilt-card glass glass-border rounded-2xl overflow-hidden group cursor-pointer"
                onClick={() => setSelected(p.id)}
              >
                {/* Screenshot */}
                <div
                  className={`relative aspect-[16/10] bg-gradient-to-br ${p.gradient} overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Mock UI */}
                  <div className="absolute inset-4 rounded-xl glass border border-white/20 overflow-hidden">
                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-black/20">
                      <span className="w-2 h-2 rounded-full bg-red-400/80" />
                      <span className="w-2 h-2 rounded-full bg-yellow-400/80" />
                      <span className="w-2 h-2 rounded-full bg-green-400/80" />
                      <div className="ml-3 flex-1 h-4 rounded bg-white/5" />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="h-3 w-3/4 rounded bg-white/15" />
                      <div className="h-2 w-1/2 rounded bg-white/10" />
                      <div className="mt-4 flex gap-2">
                        <div className="h-16 flex-1 rounded-lg bg-white/10" />
                        <div className="h-16 flex-1 rounded-lg bg-white/5" />
                      </div>
                      <div className="flex gap-2 pt-2">
                        <div className="h-6 w-20 rounded bg-blue-400/40" />
                        <div className="h-6 w-16 rounded bg-white/5" />
                      </div>
                    </div>
                  </div>

                  {/* Emoji badge */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-xl glass-strong border border-white/20 grid place-items-center text-2xl">
                    {p.emoji}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
                      {p.category}
                    </span>
                    <span className="text-xs text-white/40 font-mono">
                      ↗
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-gradient transition">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/60">{p.tagline}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-white/70 border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                    {p.tech.length > 4 && (
                      <span className="text-[11px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                        +{p.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm grid place-items-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="glass-strong glass-border rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`relative aspect-[16/9] bg-gradient-to-br ${activeProject.gradient} overflow-hidden rounded-t-3xl`}
              >
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-8 rounded-xl glass border border-white/20 overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-black/20">
                    <span className="w-2 h-2 rounded-full bg-red-400/80" />
                    <span className="w-2 h-2 rounded-full bg-yellow-400/80" />
                    <span className="w-2 h-2 rounded-full bg-green-400/80" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="h-4 w-3/4 rounded bg-white/15" />
                    <div className="h-3 w-1/2 rounded bg-white/10" />
                    <div className="grid grid-cols-3 gap-2 pt-4">
                      <div className="h-20 rounded-lg bg-white/10" />
                      <div className="h-20 rounded-lg bg-white/5" />
                      <div className="h-20 rounded-lg bg-white/10" />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 grid place-items-center rounded-full glass-strong border border-white/20 hover:bg-white/20 transition text-white"
                  aria-label="Close"
                >
                  ✕
                </button>
                <div className="absolute top-4 left-4 w-14 h-14 rounded-xl glass-strong border border-white/20 grid place-items-center text-3xl">
                  {activeProject.emoji}
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-blue-400 px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20">
                    {activeProject.category}
                  </span>
                </div>
                <h3 className="font-display text-3xl font-bold text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-2 text-white/60">{activeProject.tagline}</p>
                <p className="mt-5 text-white/75 leading-relaxed">
                  {activeProject.description}
                </p>

                <div className="mt-6">
                  <div className="text-xs font-mono uppercase tracking-wider text-white/40 mb-3">
                    Tech stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1.5 rounded-md bg-white/5 text-white/80 border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-semibold px-5 py-2.5 rounded-xl transition"
                  >
                    Live Demo
                    <span>↗</span>
                  </a>
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 glass glass-border hover:bg-white/8 text-white font-semibold px-5 py-2.5 rounded-xl transition"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .5C5.73.5.73 5.5.73 11.77c0 4.99 3.23 9.22 7.71 10.72.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.34-3.8-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.42.1-2.96 0 0 .94-.3 3.08 1.15.9-.25 1.86-.37 2.81-.38.95.01 1.91.13 2.81.38 2.14-1.45 3.08-1.15 3.08-1.15.6 1.54.22 2.68.11 2.96.72.79 1.15 1.8 1.15 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54 4.48-1.5 7.7-5.73 7.7-10.72C23.27 5.5 18.27.5 12 .5z" />
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
