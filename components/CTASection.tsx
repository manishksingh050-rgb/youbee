"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-pad">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-yellow-400/5 to-transparent" />
          <div className="absolute inset-0 border border-yellow-400/20 rounded-3xl" />
          <div className="absolute inset-0 dot-grid opacity-30" />

          {/* Glow orbs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-400/8 rounded-full blur-3xl" />

          <div className="relative z-10 px-8 md:px-16 py-16 md:py-20 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              className="inline-flex items-center gap-2 glass-yellow rounded-full px-4 py-1.5 mb-6"
            >
              <Zap size={14} className="text-yellow-400" />
              <span className="text-yellow-400 text-xs font-semibold uppercase tracking-wide">Ready to Scale?</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Ready to become the <br />
              <span className="text-gradient">next big creator?</span>
            </h2>
            <p className="text-white/50 text-lg max-w-lg mx-auto mb-10">
              Join 100+ creators who trusted YOUBEE to take their content from good to legendary.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full gradient-yellow text-black font-bold text-base hover:opacity-90 transition-all yellow-glow group"
              >
                Apply Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass text-white font-medium text-base hover:bg-white/8 transition-all"
              >
                Book a Discovery Call
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
