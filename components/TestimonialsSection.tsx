"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aryan Sharma",
    handle: "@aryantech",
    role: "Tech YouTuber · 250K Subscribers",
    text: "YOUBEE transformed how I approach my content. Within 3 months of working with them, my channel grew from 50K to 250K subscribers. The thumbnail redesign alone doubled my CTR.",
    avatar: "A",
    color: "#3B82F6",
  },
  {
    name: "Priya Mehta",
    handle: "@priyalifestyle",
    role: "Lifestyle Creator · 180K Followers",
    text: "The sponsorship deals YOUBEE brought in changed my income completely. They negotiate better than I ever could, and they only connect me with brands that actually fit my audience.",
    avatar: "P",
    color: "#EC4899",
  },
  {
    name: "Rohan Gupta",
    handle: "@rohangaming",
    role: "Gaming Streamer · 90K Subscribers",
    text: "I was burning out trying to handle edits, strategy, and brand deals alone. YOUBEE took over everything. Now I just create, and everything else runs smoothly.",
    avatar: "R",
    color: "#10B981",
  },
  {
    name: "Sneha Jain",
    handle: "@snehapodcast",
    role: "Podcaster · 40K Listeners",
    text: "From zero web presence to a full branded website and 3 sponsorships in my first month — YOUBEE operates at a completely different level than I expected.",
    avatar: "S",
    color: "#8B5CF6",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-yellow-400/4 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Creator Stories</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            What Creators <span className="text-gradient">Say</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Main card */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-3xl p-8 md:p-12 relative"
              >
                {/* Quote icon */}
                <Quote size={40} className="text-yellow-400/20 absolute top-8 right-8" />

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 italic">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-black font-bold text-lg flex-shrink-0"
                    style={{ background: t.color }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{t.name}</p>
                    <p className="text-yellow-400 text-sm">{t.handle}</p>
                    <p className="text-white/30 text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-2 rounded-full transition-all ${i === current ? "w-8 bg-yellow-400" : "w-2 bg-white/20"}`}
                  aria-label={`Go to testimonial ${i+1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={() => go(-1)}
                className="w-10 h-10 glass rounded-full flex items-center justify-center hover:border-yellow-400/30 transition-all text-white/60 hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                className="w-10 h-10 glass rounded-full flex items-center justify-center hover:border-yellow-400/30 transition-all text-white/60 hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
