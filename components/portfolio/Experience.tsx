'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { Experience } from '@/types';

const ease = [0.16, 1, 0.3, 1] as const;

function sortLatestFirst(experiences: Experience[]): Experience[] {
  return [...experiences].sort((a, b) => {
    if (a.is_current !== b.is_current) return a.is_current ? -1 : 1;
    return (parseInt(b.start_date) || 0) - (parseInt(a.start_date) || 0);
  });
}

export default function Experience({ experiences }: { experiences: Experience[] }) {
  const sorted = sortLatestFirst(experiences);
  const [expanded, setExpanded] = useState<string | null>(sorted[0]?.id ?? null);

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
              style={{ background: 'linear-gradient(to bottom, var(--accent), var(--accent-3))' }}
            />
            <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>Experience</span>
          </div>
          <span className="section-label" style={{ color: 'var(--text-faint)' }}>04 — Work History</span>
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
          Work history
        </motion.h2>

        {/* Timeline */}
        <div className="relative pl-5 sm:pl-7">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-3 bottom-3 w-px"
            style={{
              background: 'linear-gradient(to bottom, rgba(129,140,248,0.4), rgba(129,140,248,0.05))',
            }}
          />

          <div className="space-y-3">
            {sorted.map((exp, index) => {
              const isOpen = expanded === exp.id;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, ease, delay: index * 0.06 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-5 sm:-left-7 top-5 w-2 h-2 rounded-full border"
                    style={{
                      borderColor: isOpen ? 'var(--accent)' : 'var(--border-light)',
                      background: isOpen ? 'var(--accent)' : 'var(--bg)',
                      boxShadow: isOpen ? '0 0 8px rgba(129,140,248,0.4)' : 'none',
                      transition: 'all 0.3s ease',
                      marginLeft: '-4px',
                    }}
                  />

                  <div
                    className="overflow-hidden rounded-2xl"
                    style={{
                      border: `1px solid ${isOpen ? 'rgba(129,140,248,0.3)' : 'var(--border)'}`,
                      background: isOpen ? 'var(--surface)' : 'transparent',
                      boxShadow: isOpen ? '0 4px 24px rgba(129,140,248,0.08)' : 'none',
                      transition: 'border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease',
                    }}
                  >
                    <button
                      className="w-full text-left px-5 sm:px-6 py-5 flex items-start justify-between gap-6"
                      onClick={() => setExpanded(isOpen ? null : exp.id)}
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <span
                          className="text-xs font-bold tabular-nums flex-shrink-0 mt-1 px-2 py-0.5 rounded-md"
                          style={{
                            background: isOpen ? 'rgba(129,140,248,0.12)' : 'var(--surface)',
                            color: isOpen ? 'var(--accent)' : 'var(--text-faint)',
                            border: `1px solid ${isOpen ? 'rgba(129,140,248,0.22)' : 'var(--border)'}`,
                            transition: 'all 0.3s ease',
                          }}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                            <span className="text-base sm:text-lg font-bold leading-tight" style={{ color: 'var(--text)' }}>
                              {exp.role}
                            </span>
                            {exp.is_current && (
                              <span className="accent-badge accent-badge-emerald">Current</span>
                            )}
                          </div>
                          <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                            {exp.company}
                            <span className="mx-2" style={{ color: 'var(--text-faint)' }}>·</span>
                            <span style={{ color: 'var(--text-faint)' }}>
                              {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date}
                            </span>
                          </p>
                        </div>
                      </div>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        className="flex-shrink-0 mt-1"
                        style={{ color: isOpen ? 'var(--accent)' : 'var(--text-faint)' }}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && exp.description.length > 0 && (
                        <motion.div
                          key="content"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                          className="overflow-hidden"
                        >
                          <div
                            className="mx-5 sm:mx-6 mb-5 pb-5 pt-1"
                            style={{ borderTop: '1px solid var(--border)' }}
                          >
                            <ul className="space-y-3 pt-4 pl-10">
                              {exp.description.map((item, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.05 * i }}
                                  className="flex items-start gap-3 text-sm leading-relaxed"
                                  style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}
                                >
                                  <span
                                    className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                                    style={{ background: 'var(--accent)' }}
                                  />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
