"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedCounter from "./AnimatedCounter";
import { Users, Eye, Handshake, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: 100, suffix: "+", label: "Creators Supported", desc: "Growing every month" },
  { icon: Eye, value: 1, suffix: "M+", label: "Views Generated", desc: "Across all platforms" },
  { icon: Handshake, value: 50, suffix: "+", label: "Brand Opportunities", desc: "Deal pipeline active" },
  { icon: Clock, value: 24, suffix: "/7", label: "Team Support", desc: "Always in your corner" },
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="section-pad relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-400/[0.02] to-transparent pointer-events-none" />
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">By The Numbers</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Results That <span className="text-gradient">Speak</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 md:p-8 text-center group hover:border-yellow-400/20 transition-all"
            >
              <div className="w-12 h-12 glass-yellow rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <stat.icon size={22} className="text-yellow-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-white/30 text-xs">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
