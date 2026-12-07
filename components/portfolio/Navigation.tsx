'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { Profile } from '@/types';
import ParticleField from './ParticleField';

const NAV_LINKS = [
  { label: 'About',      href: '/about' },
  { label: 'Skills',     href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Education',  href: '/education' },
  { label: 'Projects',   href: '/projects' },
  { label: 'Training',   href: '/training' },
  { label: 'Contact',    href: '/contact' },
];

export default function Navigation({ profile }: { profile: Profile | null }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', latest => {
    const previous = scrollY.getPrevious() ?? 0;
    if (open) { setHidden(false); return; }
    setHidden(latest > previous && latest > 140);
  });

  const initials = (profile?.name ?? 'SR').split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  const displayName = (profile?.name ?? 'Sherwin Roxas').split(' ').slice(0, 2).join(' ');
  const isActive = (href: string) => pathname === href;

  return (
    <>
      <ParticleField />

      <motion.nav
        animate={{ y: hidden ? -56 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 36 }}
        className="fixed top-0 left-0 right-0 z-40 ios-nav"
        style={{ height: 56 }}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div
              className="w-8 h-8 flex items-center justify-center font-bold text-xs flex-shrink-0 rounded-lg"
              style={{
                background: 'linear-gradient(135deg, var(--accent) 0%, #6D75F0 100%)',
                color: '#fff',
                boxShadow: '0 2px 12px rgba(129,140,248,0.35)',
              }}
            >
              {initials}
            </div>
            <span className="hidden sm:block text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {displayName}
            </span>
          </Link>

          {/* Desktop center nav */}
          <div className="hidden xl:flex items-center gap-1 flex-1 justify-center">
            {NAV_LINKS.map(link => (
              <Link
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all"
                style={{
                  color: isActive(link.href) ? 'var(--text)' : 'var(--text-muted)',
                  background: isActive(link.href) ? 'rgba(129,140,248,0.12)' : 'transparent',
                }}
                onMouseEnter={e => {
                  if (!isActive(link.href)) {
                    (e.currentTarget as HTMLElement).style.color = 'var(--text)';
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive(link.href)) {
                    (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }
                }}
              >
                {link.label}
                {isActive(link.href) && (
                  <span
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right cluster */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: 'var(--accent-2)',
                  animation: 'pulse-dot 2s ease-in-out infinite',
                }}
              />
              <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Available</span>
            </div>

            <Link
              href="/resume"
              className="hidden sm:block text-sm font-medium transition-colors px-3 py-1.5 rounded-lg"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              CV
            </Link>

            <Link
              href="/contact"
              className="hidden sm:block text-sm font-semibold px-4 py-2 rounded-lg transition-all"
              style={{
                background: 'linear-gradient(135deg, var(--accent) 0%, #6D75F0 100%)',
                color: '#fff',
                boxShadow: '0 2px 10px rgba(129,140,248,0.3)',
                textDecoration: 'none',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 18px rgba(129,140,248,0.45)';
                (e.currentTarget as HTMLElement).style.opacity = '0.9';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 10px rgba(129,140,248,0.3)';
                (e.currentTarget as HTMLElement).style.opacity = '1';
              }}
            >
              Contact
            </Link>

            {/* Mobile hamburger */}
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setOpen(!open)}
              className="xl:hidden w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
              style={{ color: 'var(--text-muted)', background: 'rgba(255,255,255,0.04)' }}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-30 xl:hidden pt-14">
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 480, damping: 34 }}
              className="mx-3 mt-2 overflow-hidden"
              style={{
                background: 'rgba(13,16,32,0.97)',
                border: '1px solid var(--border-light)',
                borderRadius: 16,
                backdropFilter: 'blur(24px)',
              }}
            >
              {[...NAV_LINKS, { label: 'Resume / CV', href: '/resume' }].map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-5 py-4 text-sm font-medium border-b transition-all"
                    style={{
                      borderColor: 'var(--border)',
                      color: isActive(link.href) ? 'var(--accent)' : 'var(--text-muted)',
                      background: isActive(link.href) ? 'rgba(129,140,248,0.06)' : 'transparent',
                    }}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                    )}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 -z-10"
              style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
              onClick={() => setOpen(false)}
            />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
