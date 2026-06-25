"use client";
import { motion } from "framer-motion";
import { Users, Video, Palette, Target, Megaphone, Globe, Smartphone, Star } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Creator Management",
    desc: "Full-stack management for your creator journey — from strategy to execution, we handle it all.",
    color: "#FFD400",
    tag: "Core Service",
  },
  {
    icon: Video,
    title: "Video Editing",
    desc: "Professional post-production that transforms raw footage into engaging, retention-optimized content.",
    color: "#3B82F6",
    tag: "Production",
  },
  {
    icon: Palette,
    title: "Thumbnail Design",
    desc: "High-CTR thumbnails designed with proven psychology to maximize click-through rates.",
    color: "#EC4899",
    tag: "Design",
  },
  {
    icon: Target,
    title: "Content Strategy",
    desc: "Data-driven content roadmaps built around your niche, audience, and growth goals.",
    color: "#10B981",
    tag: "Strategy",
  },
  {
    icon: Megaphone,
    title: "Sponsorship Outreach",
    desc: "We connect you with brand partners that match your audience and negotiate deals on your behalf.",
    color: "#F59E0B",
    tag: "Revenue",
  },
  {
    icon: Globe,
    title: "Website Development",
    desc: "Custom creator websites, link-in-bio pages, and portfolio sites that convert visitors to fans.",
    color: "#8B5CF6",
    tag: "Development",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Mobile apps and fan platforms to create deeper engagement beyond social media platforms.",
    color: "#06B6D4",
    tag: "Development",
  },
  {
    icon: Star,
    title: "Personal Branding",
    desc: "Build a memorable personal brand identity — from visual system to tone of voice and positioning.",
    color: "#FFD400",
    tag: "Branding",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-pad">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">What We Do</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Services Built for <span className="text-gradient">Creators</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Every service is designed with one goal — accelerating your growth from creator to a full-fledged media brand.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-6 group hover:border-white/15 transition-all cursor-default"
            >
              {/* Tag */}
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-medium">
                {service.tag}
              </span>

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mt-3 mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
              >
                <service.icon size={22} style={{ color: service.color }} />
              </div>

              <h3 className="text-white font-semibold text-base mb-2">{service.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{service.desc}</p>

              {/* Hover accent */}
              <div
                className="mt-4 h-px w-0 group-hover:w-full transition-all duration-300"
                style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
