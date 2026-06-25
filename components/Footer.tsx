"use client";
import Link from "next/link";
import { AtSign, Link2, Rss, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  Company: [
    { label: "Home", href: "/" },
    { label: "Our Experience", href: "/experience" },
    { label: "Join Us", href: "/join" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Creator Management", href: "/" },
    { label: "Video Editing", href: "/" },
    { label: "Content Strategy", href: "/" },
    { label: "Sponsorship Outreach", href: "/" },
    { label: "Personal Branding", href: "/" },
  ],
};

const socials = [
  { icon: AtSign, href: "#", label: "Instagram" },
  { icon: Link2, href: "#", label: "LinkedIn" },
  { icon: Rss, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="hex-badge w-8 h-9">
                <span className="text-black font-bold text-xs">YB</span>
              </div>
              <span className="text-xl font-bold tracking-wider">
                YOU<span className="text-gradient">BEE</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              From Creator to Brand. From Content to Empire. We help creators scale faster with end-to-end management, production, and growth strategy.
            </p>
            <div className="flex items-center gap-2 text-white/40 text-sm mb-2">
              <MapPin size={14} />
              <span>India</span>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <Mail size={14} />
              <a href="mailto:hello@youbee.in" className="hover:text-yellow-400 transition-colors">hello@youbee.in</a>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/50 hover:text-yellow-400 hover:border-yellow-400/30 transition-all"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4 text-sm">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/40 text-sm hover:text-yellow-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} YOUBEE. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Built with 🐝 in India
          </p>
        </div>
      </div>
    </footer>
  );
}
