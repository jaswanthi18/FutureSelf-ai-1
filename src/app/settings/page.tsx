'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Bell,
  Shield,
  Key,
  Palette,
  Globe,
  Save,
  Mail,
  Smartphone,
  Monitor,
  Moon,
  Sun,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import GradientButton from '@/components/ui/GradientButton';

const tabs = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'preferences', label: 'Preferences', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Keys', icon: Key },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account');

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container-custom max-w-5xl">
        <SectionHeading
          badge="Settings"
          title="Account Settings"
          subtitle="Manage your account preferences and configuration."
          align="left"
        />

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-neon-purple/10 text-white border border-neon-purple/20'
                      : 'text-foreground/50 hover:text-foreground/80 hover:bg-surface-light'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'account' && (
                <GlassCard hover={false} padding="p-8">
                  <h3 className="text-lg font-bold text-foreground mb-6">Account Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-1.5">Full Name</label>
                      <input defaultValue="Alex Johnson" className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground focus:outline-none focus:border-neon-purple/40 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-1.5">Email</label>
                      <input defaultValue="alex@example.com" className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground focus:outline-none focus:border-neon-purple/40 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-1.5">Location</label>
                      <input defaultValue="Bangalore, India" className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground focus:outline-none focus:border-neon-purple/40 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-1.5">Occupation</label>
                      <input defaultValue="Software Engineer" className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground focus:outline-none focus:border-neon-purple/40 transition-all" />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-foreground/60 mb-1.5">Bio</label>
                    <textarea defaultValue="Passionate about making data-driven life decisions. Using FutureSelf AI to plan my career transition and financial goals." rows={3} className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground focus:outline-none focus:border-neon-purple/40 resize-none transition-all" />
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-glass-border">
                    <button className="text-sm text-red-400 hover:text-red-300 transition-colors cursor-pointer">
                      Delete Account
                    </button>
                    <GradientButton size="sm">
                      <Save className="w-4 h-4" />
                      Save Changes
                    </GradientButton>
                  </div>
                </GlassCard>
              )}

              {activeTab === 'preferences' && (
                <GlassCard hover={false} padding="p-8">
                  <h3 className="text-lg font-bold text-foreground mb-6">Preferences</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-3">Theme</label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: 'Dark', icon: Moon, active: true },
                          { label: 'Light', icon: Sun, active: false },
                          { label: 'System', icon: Monitor, active: false },
                        ].map((theme) => (
                          <button
                            key={theme.label}
                            className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                              theme.active
                                ? 'bg-neon-purple/15 text-neon-purple border border-neon-purple/25'
                                : 'bg-surface border border-glass-border text-foreground/50 hover:text-foreground/70'
                            }`}
                          >
                            <theme.icon className="w-4 h-4" />
                            {theme.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-3">Language</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-surface border border-glass-border text-foreground focus:outline-none focus:border-neon-purple/40 transition-all">
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Spanish</option>
                        <option>French</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground/60 mb-3">Default Timeline</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['1 Year', '3 Years', '5 Years', '10 Years'].map((t, i) => (
                          <button
                            key={t}
                            className={`py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                              i === 1
                                ? 'bg-neon-blue/15 text-neon-blue border border-neon-blue/25'
                                : 'bg-surface border border-glass-border text-foreground/50'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-glass-border">
                      <GradientButton size="sm">
                        <Save className="w-4 h-4" />
                        Save Preferences
                      </GradientButton>
                    </div>
                  </div>
                </GlassCard>
              )}

              {activeTab === 'notifications' && (
                <GlassCard hover={false} padding="p-8">
                  <h3 className="text-lg font-bold text-foreground mb-6">Notification Preferences</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Simulation completed', desc: 'Get notified when your simulation finishes', icon: Mail, enabled: true },
                      { label: 'Weekly insights', desc: 'Receive AI-generated weekly decision insights', icon: Bell, enabled: true },
                      { label: 'Agent updates', desc: 'Notifications about AI agent improvements', icon: Shield, enabled: false },
                      { label: 'Product updates', desc: 'New features and platform updates', icon: Globe, enabled: true },
                      { label: 'Push notifications', desc: 'Browser push notifications for real-time alerts', icon: Smartphone, enabled: false },
                    ].map((notif) => {
                      const Icon = notif.icon;
                      return (
                        <div
                          key={notif.label}
                          className="flex items-center justify-between p-4 rounded-xl bg-surface/40 border border-glass-border"
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-5 h-5 text-foreground/40" />
                            <div>
                              <p className="text-sm font-medium text-foreground">{notif.label}</p>
                              <p className="text-xs text-foreground/40">{notif.desc}</p>
                            </div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked={notif.enabled} className="sr-only peer" />
                            <div className="w-11 h-6 bg-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-foreground/50 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-purple/40 peer-checked:after:bg-neon-purple" />
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </GlassCard>
              )}

              {activeTab === 'api' && (
                <GlassCard hover={false} padding="p-8">
                  <h3 className="text-lg font-bold text-foreground mb-2">API Keys</h3>
                  <p className="text-sm text-foreground/50 mb-6">Manage API keys for programmatic access to FutureSelf AI.</p>

                  <div className="space-y-3 mb-6">
                    {[
                      { name: 'Production Key', key: 'fsa_live_••••••••••••••••abcd', created: 'Mar 15, 2026', status: 'active' },
                      { name: 'Development Key', key: 'fsa_test_••••••••••••••••wxyz', created: 'Mar 20, 2026', status: 'active' },
                    ].map((apiKey) => (
                      <div
                        key={apiKey.name}
                        className="flex items-center justify-between p-4 rounded-xl bg-surface/40 border border-glass-border"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground">{apiKey.name}</p>
                          <p className="text-xs font-mono text-foreground/30 mt-0.5">{apiKey.key}</p>
                          <p className="text-xs text-foreground/20 mt-1">Created {apiKey.created}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-neon-green capitalize">{apiKey.status}</span>
                          <button className="px-3 py-1.5 rounded-lg text-xs bg-surface border border-glass-border text-foreground/50 hover:text-foreground transition-colors cursor-pointer">
                            Revoke
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <GradientButton variant="secondary" size="sm">
                    <Key className="w-4 h-4" />
                    Generate New Key
                  </GradientButton>
                </GlassCard>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
