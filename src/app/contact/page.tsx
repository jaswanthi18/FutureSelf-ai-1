'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  MessageCircle,
  Clock,
  ArrowRight,
  Globe,
  ExternalLink,
  Video,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import GradientButton from '@/components/ui/GradientButton';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom">
        <SectionHeading
          badge="Contact"
          title="Get in Touch"
          subtitle="Have questions about FutureSelf AI? We'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact form */}
          <div className="lg:col-span-3">
            <GlassCard hover={false} padding="p-8">
              {!submitted ? (
                <>
                  <h3 className="text-lg font-bold text-foreground mb-6">Send us a message</h3>
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground/60 mb-1.5">First Name</label>
                        <input
                          type="text"
                          placeholder="John"
                          className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground/60 mb-1.5">Last Name</label>
                        <input
                          type="text"
                          placeholder="Doe"
                          className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-1.5">Email</label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-1.5">Subject</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground focus:outline-none focus:border-neon-purple/40 transition-all">
                        <option value="">Select a topic</option>
                        <option>General Inquiry</option>
                        <option>Enterprise Sales</option>
                        <option>Technical Support</option>
                        <option>Partnership</option>
                        <option>Press & Media</option>
                        <option>Bug Report</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-1.5">Message</label>
                      <textarea
                        rows={5}
                        placeholder="Tell us how we can help..."
                        className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-neon-purple/40 resize-none transition-all"
                      />
                    </div>
                    <GradientButton onClick={() => setSubmitted(true)} fullWidth>
                      <Send className="w-4 h-4" />
                      Send Message
                    </GradientButton>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-neon-green/15 border border-neon-green/25 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-neon-green" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-sm text-foreground/50 mb-6">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-sm text-neon-purple hover:text-neon-purple/80 transition-colors cursor-pointer"
                  >
                    Send another message →
                  </button>
                </motion.div>
              )}
            </GlassCard>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: Mail, title: 'Email', value: 'hello@futureself.ai', sub: 'We reply within 24 hours' },
              { icon: MapPin, title: 'Office', value: 'Koramangala, Bangalore', sub: 'Karnataka 560034, India' },
              { icon: Phone, title: 'Phone', value: '+91 80 4567 8900', sub: 'Mon-Fri, 9am-6pm IST' },
              { icon: MessageCircle, title: 'Live Chat', value: 'Available 24/7', sub: 'Average response: 2 minutes' },
            ].map((info, i) => {
              const Icon = info.icon;
              return (
                <GlassCard key={info.title} delay={i * 0.1} padding="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-neon-purple" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{info.title}</h4>
                      <p className="text-sm text-foreground/70">{info.value}</p>
                      <p className="text-xs text-foreground/30">{info.sub}</p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}

            {/* Social */}
            <GlassCard padding="p-5">
              <h4 className="text-sm font-semibold text-foreground mb-3">Follow Us</h4>
              <div className="flex gap-2">
                {[
                  { icon: MessageCircle, label: 'Twitter' },
                  { icon: ExternalLink, label: 'GitHub' },
                  { icon: Globe, label: 'LinkedIn' },
                  { icon: Video, label: 'YouTube' },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <button
                      key={social.label}
                      className="p-2.5 rounded-xl bg-surface border border-glass-border text-foreground/40 hover:text-neon-purple hover:border-neon-purple/20 transition-all cursor-pointer"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </GlassCard>

            {/* FAQ hint */}
            <div className="rounded-xl p-5 bg-neon-purple/5 border border-neon-purple/15">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-neon-purple" />
                <span className="text-sm font-semibold text-foreground">Need quick answers?</span>
              </div>
              <p className="text-xs text-foreground/50 mb-3">
                Check our FAQ section for instant answers to common questions.
              </p>
              <a href="/pricing#faq" className="text-xs text-neon-purple flex items-center gap-1 hover:gap-2 transition-all">
                Visit FAQ <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
