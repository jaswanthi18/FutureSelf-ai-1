'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import {
  Rocket, Dumbbell, Code, Briefcase, BookOpen, DollarSign, Heart, Languages,
  Zap, Brain, Target, Star, Award, Flame, Music, Camera, Palette, Plane,
  Gamepad2, Coffee, ShoppingBag, Headphones, Globe, PenTool, GraduationCap,
  Lightbulb, Shield, TrendingUp, Users, Home, Smartphone, Bike, Mountain,
  Utensils, Leaf, Sparkles, Gift, Map, Compass, Telescope, Atom,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Rocket, Dumbbell, Code, Briefcase, BookOpen, DollarSign, Heart, Languages,
  Zap, Brain, Target, Star, Award, Flame, Music, Camera, Palette, Plane,
  Gamepad2, Coffee, ShoppingBag, Headphones, Globe, PenTool, GraduationCap,
  Lightbulb, Shield, TrendingUp, Users, Home, Smartphone, Bike, Mountain,
  Utensils, Leaf, Sparkles, Gift, Map, Compass, Telescope, Atom,
};

export const allIconNames = Object.keys(iconMap);

/** Get a Lucide icon component by string name. Falls back to Sparkles. */
export function getIconByName(name: string): LucideIcon {
  return iconMap[name] || Sparkles;
}

interface IconPickerProps {
  selected: string;
  onSelect: (name: string) => void;
  color?: string;
}

export default function IconPicker({ selected, onSelect, color = '#8B5CF6' }: IconPickerProps) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return allIconNames;
    const q = search.toLowerCase();
    return allIconNames.filter((name) => name.toLowerCase().includes(q));
  }, [search]);

  return (
    <div>
      {/* Search */}
      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search icons..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-surface/60 border border-glass-border text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-neon-purple/40 transition-colors"
        />
      </div>

      {/* Icon grid */}
      <div className="grid grid-cols-8 gap-1.5 max-h-40 overflow-y-auto pr-1">
        {filtered.map((name) => {
          const Icon = iconMap[name];
          const isSelected = selected === name;

          return (
            <motion.button
              key={name}
              type="button"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelect(name)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'ring-2'
                  : 'hover:bg-surface-light'
              }`}
              style={
                isSelected
                  ? {
                      background: `${color}20`,
                      borderColor: color,
                      boxShadow: `0 0 12px ${color}30`,
                    }
                  : undefined
              }
              title={name}
            >
              <Icon
                className="w-4.5 h-4.5"
                style={{ color: isSelected ? color : 'rgba(226, 232, 240, 0.4)' }}
              />
            </motion.button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-xs text-foreground/30 py-4">No icons found</p>
      )}
    </div>
  );
}
