'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Profile } from '@/types';
import dynamic from 'next/dynamic';

const ResumeDownloadButton = dynamic(
  () => import('@/components/resume/ResumeDownloadButton'),
  { ssr: false }
);

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 28, filter: 'blur(4px)' },
  show:    { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease, delay } },
});

export default function Hero({ profile }: { profile: Profile | null }) {
  const firstName = (profile?.name ?? 'Sherwin Roxas').split(' ')[0];
  const fullName  = profile?.name ?? 'Sherwin C. Roxas';
  const role      = profile?.title ?? 'Full Stack Developer';

  const infoRows = [
    { key: 'Name',         value: fullName },
    { key: 'Role',         value: role },
    { key: 'Based in',     value: 'Philippines' },
    { key: 'Experience',   value: 'Since 2018' },
    { key: 'Status',       value: 'Open to work', accent: true },
  ];

  return (
    <div
      className="relative min-h-screen flex flex-col justify-center pt-14"
      style={{ background: 'var(--bg)' }}
    >
      {/* Center content */}
      <div className="flex-1 flex flex-col lg:flex-row items-center lg:items-start gap-16 lg:gap-24 px-5 sm:px-10 py-20 sm:py-28 max-w-[1400px] mx-auto w-full relative z-10">

        {/* Left */}
        <div className="flex-1 min-w-0 flex flex-col justify-center">

          {/* Available indicator */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate="show"
            className="flex items-center gap-2.5 mb-6"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: 'var(--accent-2)',
                animation: 'pulse-dot 2s ease-in-out infinite',
              }}
            />
            <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              Available for opportunities
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={fadeUp(0.06)}
            initial="hidden"
            animate="show"
            className="text-xl sm:text-2xl font-medium mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            Hi, I&apos;m {firstName}
          </motion.p>

          {/* Main heading */}
          <div className="mb-8">
            <motion.h1
              variants={fadeUp(0.12)}
              initial="hidden"
              animate="show"
              className="font-extrabold leading-none tracking-tight"
              style={{
                fontSize: 'clamp(3.5rem, 10vw, 8rem)',
                background: 'linear-gradient(135deg, var(--text) 0%, rgba(238,242,255,0.8) 50%, var(--accent) 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
              }}
            >
              Full Stack
            </motion.h1>
            <motion.h1
              variants={fadeUp(0.18)}
              initial="hidden"
              animate="show"
              className="font-extrabold leading-none tracking-tight"
              style={{
                fontSize: 'clamp(3.5rem, 10vw, 8rem)',
                color: 'var(--text)',
              }}
            >
              Developer
            </motion.h1>
          </div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp(0.26)}
            initial="hidden"
            animate="show"
            className="text-base sm:text-lg mb-8 max-w-md"
            style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}
          >
            Building fast, modern web apps with clean code and thoughtful design. Based in the Philippines.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp(0.32)}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-3 mb-10"
          >
            <Link href="/projects" className="ios-btn-primary">
              View my work →
            </Link>
            <ResumeDownloadButton />
          </motion.div>

          {/* Stack line */}
          <motion.p
            variants={fadeUp(0.4)}
            initial="hidden"
            animate="show"
            className="text-sm"
            style={{ color: 'var(--text-faint)', letterSpacing: '0.01em' }}
          >
            React · Next.js · TypeScript · Laravel · MySQL · Supabase
          </motion.p>
        </div>

        {/* Right: Floating info card */}
        <motion.div
          initial={{ opacity: 0, x: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '0.5s' }}
          className="hidden lg:block w-72 xl:w-80 flex-shrink-0 relative z-10"
        >
          <div
            className="relative overflow-hidden"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-light)',
              borderRadius: 20,
              boxShadow: '0 8px 40px rgba(129,140,248,0.1), 0 2px 12px rgba(0,0,0,0.5)',
            }}
          >
            {/* Top bar */}
            <div
              className="h-px w-full"
              style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
            />

            {/* Card header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#F87171' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#FBBF24' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent-2)' }} />
              </div>
              <span className="section-label" style={{ color: 'var(--text-faint)' }}>profile.json</span>
            </div>

            {/* Data rows */}
            <div className="px-5 py-3">
              {infoRows.map(row => (
                <div
                  key={row.key}
                  className="flex items-center justify-between py-3"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-faint)' }}>
                    {row.key}
                  </span>
                  <span
                    className="text-sm font-medium text-right"
                    style={{ color: row.accent ? 'var(--accent-2)' : 'var(--text-muted)' }}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-5 py-4">
              <Link
                href="/contact"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: 'rgba(129,140,248,0.08)',
                  border: '1px solid rgba(129,140,248,0.2)',
                  color: 'var(--accent)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(129,140,248,0.15)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(129,140,248,0.08)';
                }}
              >
                Get in touch ↗
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
      />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--text-faint)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-0.5 h-6 rounded-full"
          style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
        />
      </motion.div>
    </div>
  );
}
