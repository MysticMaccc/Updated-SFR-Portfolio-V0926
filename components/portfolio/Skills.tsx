'use client';

import { motion } from 'framer-motion';
import type { Skill } from '@/types';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Skills({ skills }: { skills: Skill[] }) {
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  const categories = Object.entries(grouped);

  return (
    <div className="min-h-[calc(100vh-56px)] py-16 sm:py-24 px-5 sm:px-10 relative z-10" style={{ background: 'var(--bg)' }}>
      <div className="max-w-[1400px] mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="flex items-center justify-between mb-14 pb-4"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-1.5 h-8 rounded-full"
              style={{ background: 'linear-gradient(to bottom, var(--accent-2), var(--accent))' }}
            />
            <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>Skills</span>
          </div>
          <span className="section-label" style={{ color: 'var(--text-faint)' }}>03 — Toolset</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left: heading + summary */}
          <motion.div
            initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease }}
          >
            <h2
              className="font-extrabold tracking-tight leading-[1.05] mb-6"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                color: 'var(--text)',
              }}
            >
              Tools of<br />the trade
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              A curated set of languages, frameworks, and tools I reach for to build things that feel fast and considered.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="accent-badge">{skills.length} skills</span>
              <span className="accent-badge accent-badge-emerald">{categories.length} categories</span>
            </div>
          </motion.div>

          {/* Right: category blocks */}
          <div className="space-y-8">
            {categories.map(([category, items], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease, delay: i * 0.07 }}
              >
                {/* Category header */}
                <div
                  className="flex items-center justify-between pb-3 mb-4"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="text-xs font-bold tabular-nums px-2 py-0.5 rounded-md"
                      style={{
                        background: 'rgba(129,140,248,0.1)',
                        color: 'var(--accent)',
                        border: '1px solid rgba(129,140,248,0.2)',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text)' }}>
                      {category}
                    </span>
                  </div>
                  <span className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>{items.length}</span>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, si) => (
                    <motion.span
                      key={skill.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: si * 0.03 }}
                      className="skill-pill"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
