'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Star, Building2, ChevronDown, ChevronUp } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import GradientButton from '@/components/ui/GradientButton';

const plans = [
  {
    name: 'Free',
    price: '0',
    period: 'forever',
    description: 'Get started with basic decision simulation.',
    color: '#6B7280',
    icon: Zap,
    features: [
      '3 simulations per month',
      '1-year timeline only',
      'Basic AI analysis',
      '2 AI agents active',
      'Email support',
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '29',
    period: '/month',
    description: 'Full power for serious decision makers.',
    color: '#8B5CF6',
    icon: Star,
    features: [
      'Unlimited simulations',
      'All timelines (1-10 years)',
      'Advanced multi-agent analysis',
      'All 7 AI agents active',
      'Scenario comparison',
      'Financial projections',
      'Health impact analysis',
      'Priority support',
      'Export reports',
      'Dashboard access',
    ],
    cta: 'Start Pro Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For teams and organizations.',
    color: '#06B6D4',
    icon: Building2,
    features: [
      'Everything in Pro',
      'Custom AI model training',
      'Team collaboration',
      'API access',
      'SSO / SAML',
      'Dedicated success manager',
      'SLA guarantees',
      'Custom integrations',
      'On-premise deployment',
      'Advanced analytics',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const faqs = [
  {
    q: 'How accurate are the predictions?',
    a: 'Our multi-agent AI system achieves 91-97% confidence scores on simulations, validated against real-world outcomes across thousands of users. Accuracy improves with more context provided.',
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes, you can cancel anytime with no questions asked. Your data remains accessible for 30 days after cancellation.',
  },
  {
    q: 'What data do you collect?',
    a: 'We only use the decision context you provide for simulations. All data is encrypted, never sold, and can be deleted at any time from your settings.',
  },
  {
    q: 'How is this different from a regular pros/cons list?',
    a: 'FutureSelf AI uses 7 specialized AI agents that analyze your decision across career, finance, health, education, family, and risk dimensions simultaneously — producing quantified future simulations, not just opinions.',
  },
  {
    q: 'Is there a student discount?',
    a: 'Yes! Students get 50% off Pro plans. Verify your student status through our education verification partner.',
  },
  {
    q: 'Can I use FutureSelf AI for business decisions?',
    a: 'Absolutely. Our Enterprise plan includes team collaboration, custom AI training on your industry data, and API access for integrating decision intelligence into your workflows.',
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom">
        <SectionHeading
          badge="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="Start free and upgrade as you grow. No hidden fees, no surprises."
        />

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-24">
          {plans.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl p-8 backdrop-blur-xl transition-all duration-300 ${
                  plan.popular
                    ? 'bg-glass border-2 scale-[1.03] lg:scale-105'
                    : 'bg-glass border border-glass-border'
                }`}
                style={
                  plan.popular
                    ? {
                        borderColor: `${plan.color}50`,
                        boxShadow: `0 0 40px ${plan.color}15`,
                      }
                    : undefined
                }
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${plan.color}, #3B82F6)` }}
                  >
                    Most Popular
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${plan.color}15`, border: `1px solid ${plan.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: plan.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                </div>

                <div className="flex items-baseline gap-1 mb-2">
                  {plan.price !== 'Custom' && <span className="text-sm text-foreground/40">₹</span>}
                  <span className="text-4xl font-bold font-mono text-foreground">{plan.price}</span>
                  {plan.period && <span className="text-sm text-foreground/40">{plan.period}</span>}
                </div>
                <p className="text-sm text-foreground/50 mb-6">{plan.description}</p>

                <GradientButton
                  href={plan.name === 'Enterprise' ? '/contact' : '/register'}
                  variant={plan.popular ? 'primary' : 'secondary'}
                  fullWidth
                >
                  {plan.cta}
                </GradientButton>

                <div className="mt-6 pt-6 border-t border-glass-border space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: plan.color }} />
                      <span className="text-sm text-foreground/60">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about FutureSelf AI."
          />

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl bg-glass backdrop-blur-xl border border-glass-border overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-foreground pr-4">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-neon-purple shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-foreground/30 shrink-0" />
                  )}
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === i ? 'auto' : 0,
                    opacity: openFaq === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm text-foreground/50 leading-relaxed">{faq.a}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
