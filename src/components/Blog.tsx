import { motion } from "framer-motion";
import { blogPosts } from "../data";
import { SectionHeader } from "./About";

export default function Blog() {
  return (
    <section id="blog" className="relative py-24 md:py-32">
      <div className="relative max-w-7xl mx-auto px-5">
        <SectionHeader
          eyebrow="Blog"
          title={
            <>
              Notes from the <span className="text-gradient">bench.</span>
            </>
          }
          subtitle="Occasional essays on Web3, AI, and the craft of shipping as a solo developer."
        />

        <div className="grid md:grid-cols-3 gap-5 mt-16">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group tilt-card glass glass-border rounded-2xl overflow-hidden cursor-pointer"
            >
              <div
                className={`relative aspect-[16/9] bg-gradient-to-br ${post.gradient} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-white/90 px-2.5 py-1 rounded bg-black/30 backdrop-blur border border-white/20">
                    {post.tag}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 text-5xl opacity-80 group-hover:scale-110 transition-transform">
                  →
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-white/50 font-mono">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span>{post.readTime} read</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white leading-snug group-hover:text-gradient transition">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm text-white/60 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-5 text-sm text-blue-400 font-medium">
                  Read essay →
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
