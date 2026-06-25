"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Video, Palette, PenTool, Share2, Handshake, Globe, Megaphone, Code, MapPin, Coffee, Zap, Heart } from "lucide-react";

const roles = [
  { icon: Video, title: "Video Editors", desc: "Craft engaging, retention-optimized YouTube and short-form content.", color: "#3B82F6" },
  { icon: Palette, title: "Graphic Designers", desc: "Design visual assets that build and reinforce creator brand identities.", color: "#EC4899" },
  { icon: PenTool, title: "Thumbnail Designers", desc: "Create high-CTR thumbnails that make viewers stop mid-scroll.", color: "#FFD400" },
  { icon: Megaphone, title: "Content Writers", desc: "Write scripts, captions, email campaigns, and SEO-optimized content.", color: "#10B981" },
  { icon: Share2, title: "Social Media Managers", desc: "Manage cross-platform presence and audience engagement for creators.", color: "#8B5CF6" },
  { icon: Handshake, title: "Sponsorship Managers", desc: "Build brand partnerships and negotiate sponsorship deals.", color: "#F59E0B" },
  { icon: Globe, title: "PR Specialists", desc: "Handle press outreach, media coverage, and public reputation management.", color: "#06B6D4" },
  { icon: Code, title: "Developers", desc: "Build creator websites, apps, and digital tools for the YOUBEE network.", color: "#EF4444" },
];

const benefits = [
  { icon: MapPin, title: "Remote-First", desc: "Work from anywhere in India. We're a fully distributed team." },
  { icon: Coffee, title: "Creative Culture", desc: "A team that values creativity, authenticity, and fresh thinking every day." },
  { icon: Zap, title: "Growth-Oriented", desc: "Learn fast, grow faster. We invest in our team's skills and career trajectory." },
  { icon: Heart, title: "Flexible Work", desc: "We value output over hours. Build your schedule around your best work." },
];

const positions = [
  "Video Editor", "Graphic Designer", "Thumbnail Designer", "Content Writer",
  "Social Media Manager", "Sponsorship Manager", "PR Specialist", "Developer", "Other",
];

export default function JoinPage() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", portfolio: "", position: "", experience: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            className="inline-flex items-center gap-2 glass-yellow rounded-full px-4 py-1.5 mb-6"
          >
            <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">We're Hiring</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Join the Future of <br />
            <span className="text-gradient">Creator Growth</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            Be part of a passionate team that's redefining how creators build their brands. Remote roles, creative culture, and real impact.
          </motion.p>
        </div>
      </section>

      {/* Roles Grid */}
      <section className="section-pad">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Open Roles</p>
            <h2 className="text-4xl md:text-5xl font-bold">We're Looking For <span className="text-gradient">You</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-5 group hover:border-white/15 transition-all cursor-default"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: `${role.color}15`, border: `1px solid ${role.color}30` }}
                >
                  <role.icon size={20} style={{ color: role.color }} />
                </div>
                <h3 className="text-white font-semibold mb-2">{role.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{role.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad bg-white/[0.01]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Why Join Us</p>
            <h2 className="text-4xl md:text-5xl font-bold">Life at <span className="text-gradient">YOUBEE</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center group hover:border-yellow-400/20 transition-all"
              >
                <div className="w-12 h-12 glass-yellow rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <b.icon size={22} className="text-yellow-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{b.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-pad" id="apply">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">Apply</p>
            <h2 className="text-4xl md:text-5xl font-bold">Apply to <span className="text-gradient">YOUBEE</span></h2>
            <p className="text-white/40 mt-4 max-w-lg mx-auto">Fill in your details below. We review every application personally and will get back to you within 3–5 business days.</p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-3xl p-12 text-center yellow-glow-sm border border-yellow-400/20"
              >
                <div className="w-16 h-16 gradient-yellow rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl">
                  🐝
                </div>
                <h3 className="text-white text-2xl font-bold mb-3">Application Received!</h3>
                <p className="text-white/50 leading-relaxed">
                  Thanks for applying to YOUBEE! Our team will review your application and reach out within 3–5 business days.
                </p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                onSubmit={handleSubmit}
                className="glass rounded-3xl p-8 md:p-10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      className="form-input"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="form-input"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Phone</label>
                    <input
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="form-input"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Portfolio / Work Link *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://your-portfolio.com"
                      className="form-input"
                      value={formData.portfolio}
                      onChange={e => setFormData({...formData, portfolio: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Position Applied For *</label>
                    <select
                      required
                      className="form-select"
                      value={formData.position}
                      onChange={e => setFormData({...formData, position: e.target.value})}
                    >
                      <option value="" disabled>Select a role</option>
                      {positions.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Years of Experience *</label>
                    <select
                      required
                      className="form-select"
                      value={formData.experience}
                      onChange={e => setFormData({...formData, experience: e.target.value})}
                    >
                      <option value="" disabled>Select experience</option>
                      <option>Fresher (0–1 years)</option>
                      <option>Junior (1–2 years)</option>
                      <option>Mid-level (2–4 years)</option>
                      <option>Senior (4+ years)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-white/60 text-xs font-medium mb-1.5 block">Why do you want to join YOUBEE?</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about yourself and why you'd be a great fit..."
                    className="form-input resize-none"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-white/60 text-xs font-medium mb-1.5 block">Resume / CV</label>
                  <div className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center hover:border-yellow-400/30 transition-colors cursor-pointer">
                    <p className="text-white/30 text-sm">Drag & drop or click to upload</p>
                    <p className="text-white/20 text-xs mt-1">PDF, DOC up to 5MB</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 gradient-yellow text-black font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 yellow-glow group"
                >
                  Apply to YOUBEE
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
