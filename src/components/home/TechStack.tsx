'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';

const stack = {
  Frontend: [
    { name: 'Next.js', color: '#ffffff' },
    { name: 'React', color: '#61DAFB' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'Tailwind CSS', color: '#06B6D4' },
    { name: 'Framer Motion', color: '#FF0050' },
    { name: 'Chart.js', color: '#FF6384' },
  ],
  Backend: [
    { name: 'Node.js', color: '#339933' },
    { name: 'Python', color: '#3776AB' },
    { name: 'FastAPI', color: '#009688' },
    { name: 'PostgreSQL', color: '#336791' },
  ],
  'AI / ML': [
    { name: 'Gemini API', color: '#8B5CF6' },
    { name: 'LangGraph', color: '#10B981' },
    { name: 'CrewAI', color: '#F59E0B' },
  ],
  Infrastructure: [
    { name: 'Vercel', color: '#ffffff' },
    { name: 'Docker', color: '#2496ED' },
    { name: 'Redis', color: '#DC382D' },
  ],
};

export default function TechStack() {
  return (
    <section className="py-32 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />
      <div className="container-custom">
        <SectionHeading
          badge="Tech Stack"
          title="Built with Best-in-Class Technology"
          subtitle="A modern, scalable architecture designed for reliability, performance, and AI excellence."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(stack).map(([category, techs], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="rounded-2xl p-6 bg-glass backdrop-blur-xl border border-glass-border"
            >
              <h3 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-4">
                {category}
              </h3>
              <div className="space-y-2.5">
                {techs.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.1 + i * 0.05 }}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-surface/40 border border-glass-border hover:border-foreground/10 transition-colors group"
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full transition-shadow group-hover:shadow-[0_0_8px]"
                      style={{
                        backgroundColor: tech.color,
                        boxShadow: 'none',
                      }}
                    />
                    <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
