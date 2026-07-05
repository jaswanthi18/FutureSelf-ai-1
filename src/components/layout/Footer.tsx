'use client';

import Link from 'next/link';
import { Brain, ExternalLink, MessageCircle, Globe, Video, Mail, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Decision Simulator', href: '/simulator' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'AI Agents', href: '/agents' },
    { label: 'Pricing', href: '/pricing' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Status', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

const socials = [
  { icon: MessageCircle, href: '#', label: 'Twitter' },
  { icon: ExternalLink, href: '#', label: 'GitHub' },
  { icon: Globe, href: '#', label: 'LinkedIn' },
  { icon: Video, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-glass-border mt-32">
      {/* Gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-neon-purple/50 to-transparent" />

      <div className="container-custom pt-16 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">FutureSelf AI</span>
            </Link>
            <p className="text-sm text-foreground/50 max-w-xs mb-6 leading-relaxed">
              Talk to your future before making today&apos;s decisions. AI-powered decision simulation for life&apos;s biggest choices.
            </p>
            {/* Newsletter */}
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-glass-border text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-neon-purple/40 transition-colors"
              />
              <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white text-sm font-medium hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground/80 mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/40 hover:text-neon-purple transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-glass-border">
          <p className="text-xs text-foreground/30">
            © 2026 FutureSelf AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 rounded-lg text-foreground/30 hover:text-neon-purple hover:bg-neon-purple/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
