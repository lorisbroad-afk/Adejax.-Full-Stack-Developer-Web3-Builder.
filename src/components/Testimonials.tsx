import { motion } from "framer-motion";
import { testimonials } from "../data";
import { SectionHeader } from "./About";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="blob bg-blue-600 w-[500px] h-[500px] top-20 -left-20 opacity-20" />
      <div className="relative max-w-7xl mx-auto px-5">
        <SectionHeader
          center
          eyebrow="Testimonials"
          title={
            <>
              What clients <span className="text-gradient">say.</span>
            </>
          }
          subtitle="Real words from founders, CTOs, and product leads I've partnered with."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass glass-border rounded-2xl p-7 tilt-card relative"
            >
              <div className="text-blue-400 text-5xl font-display leading-none opacity-40">
                "
              </div>
              <p className="mt-2 text-white/80 leading-relaxed text-[15px]">
                {t.text}
              </p>

              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-white/5">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 grid place-items-center text-white font-bold text-sm shadow-[0_0_20px_rgba(59,130,246,0.35)]">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-xs text-white/50">
                    {t.role} ·{" "}
                    <a
                      href={t.site}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:underline"
                    >
                      {t.company}
                    </a>
                  </div>
                </div>
              </div>

              {/* Stars */}
              <div className="absolute top-6 right-6 flex gap-0.5 text-amber-400 text-xs">
                {"★★★★★"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
