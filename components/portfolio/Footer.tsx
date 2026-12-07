'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import type { Profile } from '@/types';

const NAV_COL = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects',   href: '/projects' },
  { label: 'Training',   href: '/training' },
  { label: 'Education',  href: '/education' },
];

const TECH_COL = [
  'Next.js 14', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Framer Motion', 'Vercel',
];

export default function Footer({ profile }: { profile: Profile | null }) {
  const year = new Date().getFullYear();
  const name = profile?.name ?? 'Sherwin Christopher F. Roxas';
  const initials = name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const linkStyle = {
    color: 'var(--text-muted)',
    textDecoration: 'none',
    fontSize: '0.875rem',
    fontWeight: 500,
    transition: 'color 0.2s ease',
  };

  return (
    <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 py-14">

        {/* 4-column grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Navigate */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: 'var(--text-faint)' }}>Navigate</p>
            <ul className="space-y-3">
              {NAV_COL.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    style={linkStyle}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Elsewhere */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: 'var(--text-faint)' }}>Elsewhere</p>
            <ul className="space-y-3">
              {profile?.github && (
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    GitHub
                  </a>
                </li>
              )}
              {profile?.linkedin && (
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    LinkedIn
                  </a>
                </li>
              )}
              <li>
                <Link
                  href="/resume"
                  style={linkStyle}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Download CV
                </Link>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: 'var(--text-faint)' }}>Location</p>
            <ul className="space-y-3">
              <li className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Philippines</li>
              <li className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>GMT+8</li>
              <li>
                <span
                  className="text-sm font-semibold"
                  style={{ color: 'var(--accent-2)' }}
                >
                  Available for work
                </span>
              </li>
            </ul>
          </div>

          {/* Built with */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: 'var(--text-faint)' }}>Built with</p>
            <ul className="space-y-3">
              {TECH_COL.map(t => (
                <li key={t} className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 flex items-center justify-center font-bold text-xs flex-shrink-0 rounded-lg"
              style={{
                background: 'linear-gradient(135deg, var(--accent) 0%, #6D75F0 100%)',
                color: '#fff',
              }}
            >
              {initials}
            </div>
            <p className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>
              © {year} {name} · All rights reserved
            </p>
          </div>
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-all rounded-lg px-3 py-2"
            style={{
              color: 'var(--text-faint)',
              cursor: 'pointer',
              background: 'none',
              border: '1px solid var(--border)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-light)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-faint)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
            }}
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to top
          </button>
        </div>
      </div>

      {/* Watermark */}
      <div className="overflow-hidden select-none pointer-events-none" style={{ height: '12vw', maxHeight: 140 }}>
        <p
          className="whitespace-nowrap text-center leading-none font-extrabold"
          style={{
            fontSize: 'clamp(3.5rem, 16vw, 12rem)',
            background: 'linear-gradient(135deg, rgba(129,140,248,0.12) 0%, rgba(52,211,153,0.08) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          {name.split(' ').slice(0, 2).join(' ').toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
