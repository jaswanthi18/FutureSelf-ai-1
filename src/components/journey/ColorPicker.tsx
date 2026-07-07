'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const presetColors = [
  '#8B5CF6', // Purple
  '#3B82F6', // Blue
  '#06B6D4', // Cyan
  '#10B981', // Green
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#EC4899', // Pink
  '#F97316', // Orange
];

interface ColorPickerProps {
  selected: string;
  onSelect: (color: string) => void;
}

export default function ColorPicker({ selected, onSelect }: ColorPickerProps) {
  return (
    <div className="flex gap-2.5 flex-wrap">
      {presetColors.map((color) => {
        const isSelected = selected === color;

        return (
          <motion.button
            key={color}
            type="button"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => onSelect(color)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
              isSelected ? 'ring-2 ring-offset-2 ring-offset-background' : ''
            }`}
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}90)`,
              // @ts-expect-error ring-color set via CSS custom property
              '--tw-ring-color': isSelected ? color : undefined,
              boxShadow: isSelected ? `0 0 16px ${color}50` : `0 0 8px ${color}20`,
            }}
          >
            {isSelected && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
          </motion.button>
        );
      })}
    </div>
  );
}
