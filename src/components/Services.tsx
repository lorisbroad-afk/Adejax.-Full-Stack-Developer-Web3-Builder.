import { motion } from "framer-motion";
import { services } from "../data";
import { SectionHeader } from "./About";

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="blob bg-blue-600 w-[500px] h-[500px] -top-20 -right-20 opacity-20" />
      <div className="relative max-w-7xl mx-auto px-5">
        <SectionHeader
          center
          eyebrow="Services"
          title={
            <>
              What I <span className="text-gradient">build.</span>
            </>
          }
          subtitle="From a one-page marketing site to a full-stack SaaS or a production smart contract — here's how I can help you ship."
        />

        <div className="grid md:grid-cols-2 gap-5 mt-16">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group tilt-card glass glass-border rounded-3xl p-8 relative overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition duration-500" />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="text-5xl">{s.icon}</div>
                  <div className="text-xs font-mono text-white/40">
                    0{i + 1}
                  </div>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-white/65 leading-relaxed">
                  {s.description}
                </p>

                <ul className="mt-6 space-y-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/80"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex items-center gap-2 text-sm text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition translate-x-0 group-hover:translate-x-1 duration-300">
                  Discuss this service
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 glass glass-border rounded-3xl p-8 md:p-12"
        >
          <h3 className="font-display text-2xl font-bold text-white mb-10">
            How we'll work together
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "Discover", d: "We jump on a 30-min call to understand your goals, users, and constraints." },
              { n: "02", t: "Design", d: "I map the architecture, wireframes, and tech stack — then we align." },
              { n: "03", t: "Build", d: "Weekly demos. You see progress, give feedback, and steer the ship with me." },
              { n: "04", t: "Ship", d: "Launch, monitor, iterate. I hand over clean docs and stay available for support." },
            ].map((p) => (
              <div key={p.n} className="relative">
                <div className="font-display text-3xl font-bold text-gradient">
                  {p.n}
                </div>
                <div className="mt-2 font-display font-semibold text-white">
                  {p.t}
                </div>
                <div className="mt-2 text-sm text-white/60 leading-relaxed">
                  {p.d}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
