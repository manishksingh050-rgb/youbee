"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Trophy, Users, Zap, Heart, Star, Target, Lightbulb } from "lucide-react";
import CTASection from "@/components/CTASection";

const milestones = [
  {
    year: "2026",
    title: "YOUBEE Founded",
    desc: "Born from a vision to bridge the gap between raw creative talent and professional brand-level execution. YOUBEE launches with its first cohort of creator partnerships.",
    highlight: true,
  },
  {
    year: "2026 Q2",
    title: "First 50 Creators",
    desc: "Reached our first milestone of managing 50+ active creators across YouTube, Instagram, and podcasting verticals.",
    highlight: false,
  },
  {
    year: "2026 Q3",
    title: "1M Views Milestone",
    desc: "Collectively generated over 1 million views across managed creator portfolios. Our content strategy proves its effectiveness.",
    highlight: false,
  },
  {
    year: "2026 Q4",
    title: "Brand Partnerships Division",
    desc: "Launched a dedicated Sponsorship & Brand Partnerships team, bringing 50+ brand opportunities to our creator network.",
    highlight: false,
  },
];

const caseStudies = [
  {
    icon: Trophy,
    tag: "Growth",
    title: "Channel Growth Story",
    metric: "5x",
    metricLabel: "Subscriber Growth",
    desc: "A tech creator went from 50K to 250K subscribers in 3 months with our content strategy, thumbnail overhaul, and posting frequency optimization.",
    color: "#FFD400",
  },
  {
    icon: Star,
    tag: "Brand Deals",
    title: "Sponsorship Pipeline",
    metric: "₹12L+",
    metricLabel: "Brand Deal Value",
    desc: "Secured 8 brand partnerships for a lifestyle creator within 2 months, negotiating rates 3x above industry average for their audience size.",
    color: "#3B82F6",
  },
  {
    icon: Zap,
    tag: "Production",
    title: "Content Production",
    metric: "40%",
    metricLabel: "More Content Output",
    desc: "By systemizing editing workflows and building a dedicated production team, we helped creators publish 40% more content without extra effort.",
    color: "#10B981",
  },
];

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "We constantly evolve with the platform algorithms and creator economy shifts." },
  { icon: Zap, title: "Creativity", desc: "Creative excellence is at the core of every piece of content and strategy we touch." },
  { icon: Heart, title: "Trust", desc: "Long-term partnerships built on transparency, honesty, and shared success." },
  { icon: Target, title: "Results", desc: "Everything we do is measurable. Growth isn't a promise — it's a process." },
];

export default function ExperiencePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass-yellow rounded-full px-4 py-1.5 mb-6"
          >
            <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">Our Story</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Built Around <br />
            <span className="text-gradient">Creator Success</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            YOUBEE was founded with a singular mission — to turn passionate creators into powerful, sustainable brands. Here's how we got here.
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="text-4xl md:text-5xl font-bold">The YOUBEE <span className="text-gradient">Timeline</span></h2>
          </motion.div>

          <div className="relative max-w-2xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-yellow-400/60 via-yellow-400/20 to-transparent" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Dot */}
                  <div className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center ${m.highlight ? "gradient-yellow" : "glass border border-yellow-400/30"}`}>
                    {m.highlight ? (
                      <span className="text-black font-bold text-xs">🐝</span>
                    ) : (
                      <CheckCircle2 size={18} className="text-yellow-400" />
                    )}
                  </div>

                  <div className={`glass rounded-2xl p-6 ${m.highlight ? "border-yellow-400/30 yellow-glow-sm" : ""}`}>
                    <span className={`text-xs font-bold uppercase tracking-widest ${m.highlight ? "text-yellow-400" : "text-white/40"}`}>{m.year}</span>
                    <h3 className="text-white font-bold text-lg mt-1 mb-2">{m.title}</h3>
                    <p className="text-white/45 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-pad bg-white/[0.01]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Results</p>
            <h2 className="text-4xl md:text-5xl font-bold">Case <span className="text-gradient">Studies</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass rounded-2xl p-7 hover:border-white/15 transition-all"
              >
                <span className="text-xs uppercase tracking-widest text-white/30 font-medium">{cs.tag}</span>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mt-3 mb-5"
                  style={{ background: `${cs.color}15`, border: `1px solid ${cs.color}30` }}
                >
                  <cs.icon size={22} style={{ color: cs.color }} />
                </div>
                <div className="text-4xl font-bold text-gradient mb-1">{cs.metric}</div>
                <p style={{ color: cs.color }} className="text-sm font-semibold mb-3">{cs.metricLabel}</p>
                <h3 className="text-white font-bold mb-2">{cs.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{cs.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Founder */}
      <section className="section-pad">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">The Team</p>
            <h2 className="text-4xl md:text-5xl font-bold">Meet the <span className="text-gradient">Founder</span></h2>
          </motion.div>

          <div className="max-w-md mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              className="glass rounded-3xl p-8 text-center yellow-glow-sm border border-yellow-400/15"
            >
              {/* Avatar */}
              <div className="w-20 h-20 gradient-yellow rounded-2xl flex items-center justify-center text-black text-2xl font-bold mx-auto mb-5">
                M
              </div>

              <h3 className="text-white text-xl font-bold mb-1">Manish K. Singh</h3>
              <p className="text-yellow-400 text-sm font-semibold mb-3">Founder & CEO</p>
              <p className="text-white/45 text-sm leading-relaxed mb-6">
                A multi-disciplinary creator, developer, and entrepreneur from Jhansi, UP. Manish founded YOUBEE to bridge the gap between creative talent and brand-level execution — drawing from his background in design, development, content, and business strategy.
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 justify-center">
                {["UI/UX Design", "Web Dev", "Content Strategy", "Brand Building", "Video Production"].map(skill => (
                  <span key={skill} className="glass-yellow px-3 py-1 rounded-full text-yellow-400 text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-white/[0.01]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">What Drives Us</p>
            <h2 className="text-4xl md:text-5xl font-bold">Our <span className="text-gradient">Values</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center hover:border-yellow-400/20 transition-all group"
              >
                <div className="w-14 h-14 glass-yellow rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <v.icon size={24} className="text-yellow-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
