import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./About";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", budget: "5k-10k", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: "", email: "", budget: "5k-10k", message: "" });
  };

  const socials = [
    {
      label: "Email",
      value: "hello@adejax.dev",
      href: "mailto:hello@adejax.dev",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      value: "+234 800 000 0000",
      href: "https://wa.me/2348000000000",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.488" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/adejax",
      href: "https://linkedin.com",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      value: "github.com/adejax",
      href: "https://github.com",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .5C5.73.5.73 5.5.73 11.77c0 4.99 3.23 9.22 7.71 10.72.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.34-3.8-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.42.1-2.96 0 0 .94-.3 3.08 1.15.9-.25 1.86-.37 2.81-.38.95.01 1.91.13 2.81.38 2.14-1.45 3.08-1.15 3.08-1.15.6 1.54.22 2.68.11 2.96.72.79 1.15 1.8 1.15 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54 4.48-1.5 7.7-5.73 7.7-10.72C23.27 5.5 18.27.5 12 .5z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="blob bg-blue-600 w-[600px] h-[600px] -bottom-40 -right-40 opacity-25" />

      <div className="relative max-w-7xl mx-auto px-5">
        <SectionHeader
          center
          eyebrow="Contact"
          title={
            <>
              Let's build <span className="text-gradient">something great.</span>
            </>
          }
          subtitle="Have a project in mind? Tell me what you're building — I reply to every message within 24 hours."
        />

        <div className="grid lg:grid-cols-5 gap-6 mt-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass glass-border rounded-2xl p-7">
              <div className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-4">
                Reach out
              </div>
              <div className="space-y-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 p-3 -mx-3 rounded-xl hover:bg-white/5 transition"
                  >
                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 grid place-items-center group-hover:bg-blue-500/20 transition">
                      {s.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white">{s.label}</div>
                      <div className="text-xs text-white/55 truncate">{s.value}</div>
                    </div>
                    <span className="text-white/30 group-hover:text-blue-400 group-hover:translate-x-1 transition">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-7">
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <div className="font-display font-semibold text-white">
                  Currently taking projects
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                I have <span className="text-white font-semibold">2 slots</span>{" "}
                open for Q2 2026. Book a free 30-min discovery call and let's see
                if we're a fit.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 glass-strong glass-border rounded-2xl p-7 md:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Your name">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:border-blue-500/60 focus:bg-white/[0.02] outline-none transition"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:border-blue-500/60 focus:bg-white/[0.02] outline-none transition"
                />
              </Field>
            </div>

            <Field label="Project budget">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {["< 5k", "5k-10k", "10k-25k", "25k+"].map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setForm({ ...form, budget: b })}
                    className={`px-4 py-3 rounded-lg text-sm font-medium border transition ${
                      form.budget === b
                        ? "bg-blue-500/15 border-blue-500/50 text-white"
                        : "bg-white/[0.02] border-white/10 text-white/70 hover:bg-white/5"
                    }`}
                  >
                    ${b}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Tell me about your project">
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What are you building? What's the timeline? Any references I should look at?"
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:border-blue-500/60 focus:bg-white/[0.02] outline-none transition resize-none"
              />
            </Field>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-white/50 max-w-sm">
                By submitting, you agree that I may contact you about your project. I never share your info.
              </p>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-[0_20px_60px_-15px_rgba(59,130,246,0.7)] transition"
              >
                {sent ? "Message sent ✓" : "Send message"}
                {!sent && <span className="group-hover:translate-x-1 transition">→</span>}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-xs font-mono uppercase tracking-wider text-white/60 mb-2">
        {label}
      </div>
      {children}
    </label>
  );
}
