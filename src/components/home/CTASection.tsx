'use client';

import { motion } from 'framer-motion';
import { Zap, ArrowRight } from 'lucide-react';
import GradientButton from '../ui/GradientButton';

export default function CTASection() {
  return (
    <section className="py-32 relative">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-neon-blue/15 to-neon-cyan/10" />
          <div className="absolute inset-0 dot-pattern" />
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-neon-purple/10 blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-neon-cyan/10 blur-[100px]" />

          <div className="relative z-10 px-8 py-20 md:px-16 md:py-28 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
            >
              <Zap className="w-4 h-4 text-neon-purple" />
              <span className="text-sm font-medium text-foreground/70">
                Free to start · No credit card required
              </span>
            </motion.div>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Start Simulating Your
              <br />
              <span className="gradient-text">Future Today</span>
            </h2>

            <p className="text-base md:text-lg text-foreground/50 max-w-xl mx-auto mb-10 leading-relaxed">
              Join 150,000+ people making smarter decisions with AI. 
              Your future self will thank you.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GradientButton href="/simulator" size="lg">
                <Zap className="w-5 h-5" />
                Simulate My Future
                <ArrowRight className="w-4 h-4" />
              </GradientButton>
              <GradientButton href="/pricing" variant="outline" size="lg">
                View Pricing
              </GradientButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
