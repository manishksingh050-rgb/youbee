"use client";
import { motion } from "framer-motion";
import { Layers, TrendingUp, Shield, Database, Link, Heart } from "lucide-react";

const reasons = [
  {
    icon: Layers,
    title: "End-to-End Management",
    desc: "From content planning to final delivery and sponsorship deals — we manage everything so you can focus on creating.",
  },
  {
    icon: TrendingUp,
    title: "Growth-Focused",
    desc: "Every decision we make is optimized for your channel growth, audience retention, and revenue expansion.",
  },
  {
    icon: Shield,
    title: "Professional Team",
    desc: "A dedicated team of editors, strategists, and brand managers who understand the creator economy deeply.",
  },
  {
    icon: Database,
    title: "Data-Driven Decisions",
    desc: "We analyze platform analytics, competitor data, and audience behavior to guide your content roadmap.",
  },
  {
    icon: Link,
    title: "Long-Term Partnerships",
    desc: "We build lasting relationships — not short engagements. Your success is our success over the long run.",
  },
  {
    icon: Heart,
    title: "Creator-First Approach",
    desc: "Everything we do centers around your vision, your voice, and your goals. You stay in full creative control.",
  },
];

export default function WhySection() {
  return (
    <section className="section-pad relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent" />
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Why YOUBEE</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              The Agency That <br />
              <span className="text-gradient">Gets Creators</span>
            </h2>
            <p className="text-white/45 text-lg leading-relaxed mb-8">
              Most agencies treat creators as clients. We treat you as a partner. YOUBEE was founded by people who understand the content landscape from the inside out.
            </p>

            {/* Large quote */}
            <div className="glass-yellow rounded-2xl p-6 relative">
              <div className="text-yellow-400 text-5xl leading-none mb-3 font-serif">"</div>
              <p className="text-white/70 text-lg italic leading-relaxed">
                From Creator to Brand. From Content to Empire.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="hex-badge w-8 h-9">
                  <span className="text-black font-bold text-xs">YB</span>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">YOUBEE</p>
                  <p className="text-white/40 text-xs">Our Promise</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-xl p-5 hover:border-yellow-400/20 transition-all group"
              >
                <div className="w-10 h-10 glass-yellow rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <reason.icon size={18} className="text-yellow-400" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1.5">{reason.title}</h3>
                <p className="text-white/35 text-xs leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
