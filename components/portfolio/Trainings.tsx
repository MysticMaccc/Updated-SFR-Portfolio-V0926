'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { Training } from '@/types';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Trainings({ trainings }: { trainings: Training[] }) {
  const grouped = trainings.reduce<Record<string, Training[]>>((acc, t) => {
    if (!acc[t.provider]) acc[t.provider] = [];
    acc[t.provider].push(t);
    return acc;
  }, {});

  const providerList = Object.entries(grouped);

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
              style={{ background: 'linear-gradient(to bottom, var(--accent-2), var(--accent-3))' }}
            />
            <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>Training</span>
          </div>
          <span className="section-label" style={{ color: 'var(--text-faint)' }}>07 — Certifications</span>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          className="mb-12"
        >
          <h2
            className="font-extrabold tracking-tight leading-[1.05] mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              color: 'var(--text)',
            }}
          >
            Courses &amp; certs
          </h2>
          <div className="flex items-center gap-3">
            <span className="accent-badge">{trainings.length} course{trainings.length !== 1 ? 's' : ''}</span>
            <span className="accent-badge accent-badge-emerald">{providerList.length} provider{providerList.length !== 1 ? 's' : ''}</span>
          </div>
        </motion.div>

        {/* Provider groups */}
        <div className="space-y-6">
          {providerList.map(([provider, courses], pi) => (
            <motion.div
              key={provider}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease, delay: pi * 0.07 }}
              className="rounded-2xl overflow-hidden"
              style={{ border: '1px solid var(--border)' }}
            >
              {/* Provider header */}
              <div
                className="flex items-center justify-between px-5 py-4"
                style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-md tabular-nums"
                    style={{
                      background: 'rgba(129,140,248,0.1)',
                      color: 'var(--accent)',
                      border: '1px solid rgba(129,140,248,0.2)',
                    }}
                  >
                    {String(pi + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text)' }}>
                    {provider}
                  </span>
                </div>
                <span className="accent-badge accent-badge-emerald">
                  {courses.length} course{courses.length !== 1 ? 's' : ''}
                </span>
              </div>

              {/* Course rows */}
              {courses.map((t, ci) => {
                const hasUrl = !!t.certificate_url;
                const Row = hasUrl ? 'a' : 'div';
                const rowProps = hasUrl
                  ? { href: t.certificate_url!, target: '_blank', rel: 'noopener noreferrer' }
                  : {};

                return (
                  <Row
                    key={t.id}
                    {...rowProps}
                    className="flex items-center justify-between px-5 py-4 pl-14 gap-4 group transition-all"
                    style={{
                      borderBottom: ci < courses.length - 1 ? '1px solid var(--border)' : 'none',
                      textDecoration: 'none',
                      cursor: hasUrl ? 'pointer' : 'default',
                      background: 'transparent',
                    }}
                    onMouseEnter={hasUrl ? (e: React.MouseEvent<HTMLElement>) => {
                      (e.currentTarget as HTMLElement).style.background = 'rgba(129,140,248,0.04)';
                    } : undefined}
                    onMouseLeave={hasUrl ? (e: React.MouseEvent<HTMLElement>) => {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                    } : undefined}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-snug" style={{ color: 'var(--text-muted)' }}>
                        {t.title}
                      </p>
                      {t.year && (
                        <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-faint)' }}>{t.year}</p>
                      )}
                    </div>

                    {hasUrl && (
                      <div
                        className="flex items-center gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: 'var(--accent)' }}
                      >
                        <span className="text-xs font-semibold hidden sm:block">View cert</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </Row>
                );
              })}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
