'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { defaultPortfolioData } from '@/lib/defaultData';
import Navigation from '@/components/portfolio/Navigation';
import Footer from '@/components/portfolio/Footer';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { FileText, Download, ArrowUpRight, User, Briefcase, BookOpen, Layers, GraduationCap, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Profile } from '@/types';

const ease = [0.16, 1, 0.3, 1] as const;

const ResumeDownloadButton = dynamic(
  () => import('@/components/resume/ResumeDownloadButton'),
  {
    ssr: false,
    loading: () => (
      <span className="ios-btn-primary opacity-50 cursor-not-allowed">
        <Download className="w-4 h-4" /> Loading…
      </span>
    ),
  }
);

const SECTIONS = [
  { label: 'About',      href: '/about',      icon: User,        color: 'var(--accent)',   desc: 'Who I am' },
  { label: 'Skills',     href: '/skills',     icon: Layers,      color: 'var(--accent-2)', desc: 'Tools & technologies' },
  { label: 'Experience', href: '/experience', icon: Briefcase,   color: 'var(--accent-3)', desc: 'Work history' },
  { label: 'Education',  href: '/education',  icon: GraduationCap, color: '#FBBF24',       desc: 'Academic background' },
  { label: 'Projects',   href: '/projects',   icon: BookOpen,    color: 'var(--accent)',   desc: 'Selected work' },
  { label: 'Training',   href: '/training',   icon: Award,       color: 'var(--accent-2)', desc: 'Courses & certs' },
];

export default function ResumePage() {
  const supabase = createClient();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    supabase.from('profiles').select('*').single().then(({ data }) => {
      setProfile(data ?? defaultPortfolioData.profile);
    });
  }, []);

  const dp = profile ?? defaultPortfolioData.profile;
  const initials = (dp?.name ?? 'SR').split(' ').map((n: string) => n[0]).slice(0, 2).join('').toUpperCase();

  return (
    <>
      <Navigation profile={dp} />
      <main className="pt-14 min-h-screen relative z-10" style={{ background: 'var(--bg)' }}>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 py-16 sm:py-24">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center justify-between mb-14 pb-4"
            style={{ borderBottom: '1px solid var(--border)' }}
          >
            <div className="flex items-center gap-3">
              <span
                className="w-1.5 h-8 rounded-full"
                style={{ background: 'linear-gradient(to bottom, var(--accent), var(--accent-2))' }}
              />
              <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>CV / Résumé</span>
            </div>
            <span className="section-label" style={{ color: 'var(--text-faint)' }}>Curriculum Vitae</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease, delay: 0.05 }}
            className="font-extrabold tracking-tight leading-[1.0] mb-14"
            style={{
              fontSize: 'clamp(3rem, 9vw, 8rem)',
              background: 'linear-gradient(135deg, var(--text) 0%, rgba(238,242,255,0.75) 40%, var(--accent) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
            }}
          >
            My résumé
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Profile card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.15 }}
              className="space-y-4"
            >
              {/* Identity card */}
              <div
                className="overflow-hidden rounded-2xl"
                style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}
              >
                {/* Top gradient bar */}
                <div
                  className="h-1 w-full"
                  style={{ background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-2) 100%)' }}
                />

                <div className="p-6">
                  {/* Avatar + name */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-xl flex-shrink-0"
                      style={{
                        background: 'linear-gradient(135deg, var(--accent) 0%, #6D75F0 100%)',
                        color: '#fff',
                        boxShadow: '0 4px 20px rgba(129,140,248,0.35)',
                      }}
                    >
                      {initials}
                    </div>
                    <div>
                      <p className="text-xl font-bold leading-tight" style={{ color: 'var(--text)' }}>
                        {dp?.name}
                      </p>
                      <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--accent-2)' }}>
                        {dp?.title}
                      </p>
                    </div>
                  </div>

                  {/* Details rows */}
                  {[
                    { key: 'Email',    value: dp?.email },
                    { key: 'Location', value: 'Philippines' },
                    { key: 'Status',   value: 'Open to opportunities', highlight: true },
                  ].filter(r => r.value).map((row, i, arr) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between py-3"
                      style={{ borderTop: '1px solid var(--border)' }}
                    >
                      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-faint)' }}>
                        {row.key}
                      </span>
                      <span
                        className="text-sm font-medium"
                        style={{ color: row.highlight ? 'var(--accent-2)' : 'var(--text-muted)' }}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bio */}
                {dp?.bio && (
                  <div
                    className="px-6 pb-6 pt-0"
                    style={{ borderTop: '1px solid var(--border)' }}
                  >
                    <p className="text-sm leading-relaxed pt-5" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                      {dp.bio}
                    </p>
                  </div>
                )}
              </div>

              {/* Download card */}
              <div
                className="flex items-center justify-between p-5 rounded-2xl transition-all"
                style={{
                  border: '1px solid var(--border-light)',
                  background: 'var(--surface)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'rgba(129,140,248,0.1)',
                      border: '1px solid rgba(129,140,248,0.2)',
                    }}
                  >
                    <FileText className="w-4.5 h-4.5" style={{ color: 'var(--accent)' }} />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--text)' }}>Download CV</p>
                    <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-faint)' }}>Generated from live data</p>
                  </div>
                </div>
                <ResumeDownloadButton />
              </div>
            </motion.div>

            {/* Portfolio navigation */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.25 }}
            >
              <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: 'var(--text-faint)' }}>
                Explore Portfolio
              </p>
              <div className="space-y-3">
                {SECTIONS.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease, delay: 0.3 + i * 0.07 }}
                    >
                      <Link
                        href={s.href}
                        className="glow-card flex items-center gap-4 p-4 group"
                        style={{ textDecoration: 'none', display: 'flex' }}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                          style={{
                            background: `${s.color}18`,
                            border: `1px solid ${s.color}30`,
                          }}
                        >
                          <Icon className="w-4.5 h-4.5" style={{ color: s.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold" style={{ color: 'var(--text)' }}>{s.label}</p>
                          <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-faint)' }}>{s.desc}</p>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ color: s.color }}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer profile={dp} />
    </>
  );
}
