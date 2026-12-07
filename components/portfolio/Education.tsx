'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import type { Education } from '@/types';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Education({ educations }: { educations: Education[] }) {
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
            <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>Education</span>
          </div>
          <span className="section-label" style={{ color: 'var(--text-faint)' }}>05 — Background</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          className="font-extrabold tracking-tight leading-[1.05] mb-12"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            color: 'var(--text)',
          }}
        >
          Academic background
        </motion.h2>

        {/* Education cards */}
        <div className="space-y-4">
          {educations.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease, delay: index * 0.08 }}
              className="glow-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-5"
            >
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(52,211,153,0.1)',
                  border: '1px solid rgba(52,211,153,0.2)',
                }}
              >
                <GraduationCap className="w-5 h-5" style={{ color: 'var(--accent-2)' }} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <span className="text-base sm:text-lg font-bold leading-tight" style={{ color: 'var(--text)' }}>
                    {edu.degree}
                  </span>
                  {edu.is_current && (
                    <span className="accent-badge accent-badge-emerald">Current</span>
                  )}
                </div>
                <p className="text-sm font-semibold mb-1" style={{ color: 'var(--accent-2)' }}>
                  {edu.field_of_study}
                </p>
                <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                  {edu.institution}
                  <span className="mx-2" style={{ color: 'var(--text-faint)' }}>·</span>
                  <span style={{ color: 'var(--text-faint)' }}>
                    {edu.start_year} — {edu.is_current ? 'Present' : (edu.end_year ?? '')}
                  </span>
                </p>
                {edu.description && (
                  <p className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}>
                    {edu.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}

          {educations.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-sm" style={{ color: 'var(--text-faint)' }}>No education entries yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
