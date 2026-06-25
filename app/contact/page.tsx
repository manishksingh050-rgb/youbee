"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, AtSign, Link2, Rss, MapPin, Mail, MessageSquare, ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "How do I join YOUBEE as a creator?",
    a: "Fill out our application form on the 'Join Us' page or book a discovery call. We review all applications personally and get back to you within 3–5 business days to discuss next steps.",
  },
  {
    q: "How do creator partnerships work?",
    a: "We start with a deep-dive strategy session to understand your goals and audience. From there, we build a custom management plan covering content, editing, and sponsorships — operating as an extension of your team.",
  },
  {
    q: "Do you work with new creators?",
    a: "Yes! We work with creators at all stages — from beginners building their first 1,000 subscribers to established creators with hundreds of thousands of followers. What matters most is your commitment to growth.",
  },
  {
    q: "How can I contact the team?",
    a: "Use the contact form on this page, email us at hello@youbee.in, or reach out through our social media channels. We aim to respond to all queries within 24–48 hours.",
  },
];

const socials = [
  { icon: AtSign, label: "Instagram", handle: "@youbeeagency", href: "#", color: "#E1306C" },
  { icon: Link2, label: "LinkedIn", handle: "YOUBEE Agency", href: "#", color: "#0A66C2" },
  { icon: Rss, label: "YouTube", handle: "@youbeeagency", href: "#", color: "#FF0000" },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ delay: index * 0.07 }}
      className="glass rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white/3 transition-colors"
      >
        <span className="text-white font-medium text-sm">{q}</span>
        {open ? <ChevronUp size={16} className="text-yellow-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-white/40 flex-shrink-0" />}
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="px-5 pb-5 text-white/45 text-sm leading-relaxed border-t border-white/5"
        >
          <p className="pt-4">{a}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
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
            <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">Get In Touch</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Let's Start Your <br />
            <span className="text-gradient">Growth Journey</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            Whether you're a creator ready to scale or a brand looking to partner — we'd love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="section-pad">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left — Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Company info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="hex-badge w-9 h-10">
                    <span className="text-black font-bold text-xs">YB</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold">YOUBEE</h3>
                    <p className="text-white/40 text-xs">Creator Management Agency</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white/50 text-sm">
                    <MapPin size={15} className="text-yellow-400 flex-shrink-0" />
                    <span>India (Remote-First)</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/50 text-sm">
                    <Mail size={15} className="text-yellow-400 flex-shrink-0" />
                    <a href="mailto:hello@youbee.in" className="hover:text-yellow-400 transition-colors">hello@youbee.in</a>
                  </div>
                  <div className="flex items-center gap-3 text-white/50 text-sm">
                    <MessageSquare size={15} className="text-yellow-400 flex-shrink-0" />
                    <span>Response within 24–48 hours</span>
                  </div>
                </div>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-white font-semibold mb-4 text-sm">Follow YOUBEE</h3>
                <div className="space-y-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}
                      >
                        <s.icon size={16} style={{ color: s.color }} />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium group-hover:text-yellow-400 transition-colors">{s.label}</p>
                        <p className="text-white/30 text-xs">{s.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Map placeholder */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: 0.2 }}
                className="glass rounded-2xl overflow-hidden h-40 relative"
              >
                <div className="absolute inset-0 dot-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={28} className="text-yellow-400 mx-auto mb-2" />
                    <p className="text-white/50 text-sm font-medium">YOUBEE HQ</p>
                    <p className="text-white/30 text-xs">India · Remote-First</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-3xl p-12 text-center yellow-glow-sm border border-yellow-400/20 h-full flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 gradient-yellow rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl">
                    🐝
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-3">Message Sent!</h3>
                  <p className="text-white/50 leading-relaxed max-w-xs">
                    Thanks for reaching out! We'll get back to you within 24–48 hours.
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
                      <label className="text-white/60 text-xs font-medium mb-1.5 block">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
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

                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Subject *</label>
                    <input
                      type="text"
                      required
                      placeholder="How can we help you?"
                      className="form-input"
                      value={formData.subject}
                      onChange={e => setFormData({...formData, subject: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="text-white/60 text-xs font-medium mb-1.5 block">Message *</label>
                    <textarea
                      rows={6}
                      required
                      placeholder="Tell us about your goals, channel, or project..."
                      className="form-input resize-none"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 gradient-yellow text-black font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 yellow-glow group"
                  >
                    Send Message
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white/[0.01]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="text-center mb-14"
          >
            <p className="text-yellow-400 text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Common <span className="text-gradient">Questions</span>
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
