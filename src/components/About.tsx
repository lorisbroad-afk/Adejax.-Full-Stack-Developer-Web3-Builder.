import { motion } from "framer-motion";
import { skills } from "../data";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-5">
        <SectionHeader
          eyebrow="About Me"
          title={
            <>
              Building at the edge of <span className="text-gradient">web, AI, and blockchain.</span>
            </>
          }
          subtitle="I help startups and businesses ship modern websites, AI-powered applications, and blockchain solutions — with a focus on clean design, fast performance, and scalable architecture."
        />

        <div className="grid lg:grid-cols-5 gap-10 mt-16">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-lg text-white/75 leading-relaxed">
              I'm <span className="text-white font-semibold">Adejax</span> — a
              full-stack developer and Web3 engineer with 5+ years of experience
              shipping products that scale. I started building websites as a
              teenager tinkering with PHP, fell in love with React during a
              hackathon in Lagos, and haven't stopped shipping since.
            </p>
            <p className="text-lg text-white/75 leading-relaxed">
              Today I partner with founders, agencies, and established businesses
              across fintech, DeFi, SaaS, and e-commerce. My sweet spot is the
              <span className="text-blue-400"> messy middle</span> — turning
              rough ideas into production-grade products, whether that's a
              landing page that converts or a smart contract that holds millions.
            </p>
            <p className="text-lg text-white/75 leading-relaxed">
              I've shipped <span className="text-white font-semibold">80+ projects</span>,
              worked with clients in <span className="text-white font-semibold">14 countries</span>,
              and I care deeply about the craft: clean code, fast performance,
              thoughtful design, and honest communication.
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              {[
                { icon: "⚡", title: "Speed", text: "Ship fast without cutting corners." },
                { icon: "🎯", title: "Craft", text: "Clean code and polished UX, always." },
                { icon: "🤝", title: "Trust", text: "Honest updates, fair pricing, no surprises." },
              ].map((v) => (
                <div key={v.title} className="glass rounded-2xl p-5 border-white/5">
                  <div className="text-3xl mb-2">{v.icon}</div>
                  <div className="font-display font-semibold text-white">{v.title}</div>
                  <div className="text-sm text-white/60 mt-1">{v.text}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            {Object.entries(skills).map(([cat, items]) => (
              <div key={cat} className="glass glass-border rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-white">{cat}</h3>
                  <span className="text-xs text-blue-400 font-mono uppercase tracking-wider">
                    {items.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1.5 rounded-md bg-white/5 text-white/80 border border-white/10 hover:border-blue-500/40 hover:text-white transition"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-blue-400 mb-5 ${
          center ? "justify-center" : ""
        }`}
      >
        <span className="w-8 h-px bg-blue-400" />
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-6 text-lg text-white/65 leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
