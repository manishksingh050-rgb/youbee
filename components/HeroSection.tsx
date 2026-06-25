"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, MonitorPlay, Mic, BarChart3, Zap, Camera, Star } from "lucide-react";

const ecosystemItems = [
  { icon: MonitorPlay, label: "YouTube", color: "#FF0000", delay: 0 },
  { icon: Camera, label: "Instagram", color: "#E1306C", delay: 0.1 },
  { icon: Mic, label: "Podcast", color: "#8B5CF6", delay: 0.2 },
  { icon: Star, label: "Sponsorship", color: "#FFD400", delay: 0.3 },
  { icon: Zap, label: "Editing", color: "#10B981", delay: 0.4 },
  { icon: BarChart3, label: "Analytics", color: "#3B82F6", delay: 0.5 },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Background layers */}
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-yellow-400/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400/4 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass-yellow rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-yellow-400 text-xs font-semibold tracking-wide uppercase">Creator Management Agency</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Build Your{" "}
              <span className="text-gradient">Audience.</span>
              <br />
              Scale Your{" "}
              <span className="relative">
                Brand.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="6"
                  viewBox="0 0 200 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <motion.path
                    d="M0 3 Q50 0 100 3 Q150 6 200 3"
                    stroke="#FFD400"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-white/55 text-lg leading-relaxed mb-10 max-w-lg"
            >
              YOUBEE helps creators grow faster with content strategy, production, sponsorships, and full-stack creator management.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full gradient-yellow text-black font-semibold text-sm hover:opacity-90 transition-all yellow-glow group"
              >
                Book a Discovery Call
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass text-white font-medium text-sm hover:bg-white/8 transition-all"
              >
                <Play size={14} className="text-yellow-400" />
                Explore Services
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full gradient-yellow border-2 border-black flex items-center justify-center">
                    <span className="text-black text-[10px] font-bold">{String.fromCharCode(64+i)}</span>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white/40 text-xs mt-0.5">Trusted by 100+ creators</p>
              </div>
            </motion.div>
          </div>

          {/* Right — Ecosystem Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Center bee logo */}
            <div className="relative w-80 h-80">
              {/* Rings */}
              <div className="absolute inset-8 rounded-full border border-white/5 animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-0 rounded-full border border-yellow-400/10 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 glass-yellow rounded-2xl flex flex-col items-center justify-center yellow-glow">
                  <div className="hex-badge w-10 h-11 mb-1">
                    <span className="text-black font-bold text-sm">YB</span>
                  </div>
                </div>
              </div>

              {/* Orbit items */}
              {ecosystemItems.map((item, i) => {
                const angle = (i * 360) / ecosystemItems.length;
                const radius = 130;
                const x = radius * Math.cos((angle - 90) * (Math.PI / 180));
                const y = radius * Math.sin((angle - 90) * (Math.PI / 180));

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + item.delay }}
                    className="absolute glass rounded-xl px-3 py-2 flex items-center gap-2 float-animation"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                      animationDelay: `${i * 0.5}s`,
                    }}
                  >
                    <item.icon size={14} style={{ color: item.color }} />
                    <span className="text-white/70 text-xs font-medium">{item.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-yellow-400/50 to-transparent" />
      </motion.div>
    </section>
  );
}
