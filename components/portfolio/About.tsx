'use client';

import { useEffect, useRef, useState, type ElementType } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import { Github, Mail, Phone, Globe } from 'lucide-react';
import type { Profile, Experience } from '@/types';

const ease = [0.16, 1, 0.3, 1] as const;

function CountUp({ value }: { value: string }) {
  const target = parseInt(value, 10) || 0;
  const suffix = value.replace(String(target), '');
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: v => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

const statGradients = [
  'linear-gradient(135deg, rgba(129,140,248,0.12), rgba(129,140,248,0.03))',
  'linear-gradient(135deg, rgba(52,211,153,0.12), rgba(52,211,153,0.03))',
  'linear-gradient(135deg, rgba(129,140,248,0.09), rgba(129,140,248,0.02))',
  'linear-gradient(135deg, rgba(52,211,153,0.09), rgba(52,211,153,0.02))',
];
const statColors = ['var(--accent)', 'var(--accent-2)', 'var(--accent)', 'var(--accent-2)'];

export default function About({ profile, experiences }: { profile: Profile | null; experiences: Experience[] }) {
  const startYear = experiences.length
    ? Math.min(...experiences.map(e => parseInt(e.start_date)))
    : 2018;
  const yearsExp = new Date().getFullYear() - startYear;

  const contacts = [
    profile?.email    && { icon: Mail,   label: profile.email,  href: `mailto:${profile.email}` },
    profile?.phone    && { icon: Phone,  label: profile.phone,  href: `tel:${profile.phone}` },
    profile?.github   && { icon: Github, label: profile.github.replace('https://github.com/', 'github.com/'), href: profile.github, external: true },
    profile?.portfolio_url && { icon: Globe, label: profile.portfolio_url.replace('https://', ''), href: profile.portfolio_url, external: true },
  ].filter(Boolean) as { icon: ElementType; label: string; href: string | null; external?: boolean }[];

  const stats = [
    { value: `${yearsExp}+`, label: 'Years Experience' },
    { value: `${experiences.length > 0 ? experiences.length : '2'}+`, label: 'Companies' },
    { value: '11+', label: 'Projects' },
    { value: '38+', label: 'Skills' },
  ];

  const metaRows = [
    { key: 'Based in',     value: 'Philippines' },
    { key: 'Discipline',   value: profile?.title ?? 'Full Stack Developer' },
    { key: 'Availability', value: 'Open to opportunities' },
  ];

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
              style={{ background: 'linear-gradient(to bottom, var(--accent), var(--accent-2))' }}
            />
            <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>About</span>
          </div>
          <span className="section-label" style={{ color: 'var(--text-faint)' }}>02 — Bio</span>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left: big number + stat cards */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease }}
              className="mb-10"
            >
              <p className="text-sm font-semibold mb-3" style={{ color: 'var(--text-faint)' }}>
                {yearsExp}+ years of experience
              </p>
              <h2
                className="font-extrabold tracking-tight leading-[1.05]"
                style={{
                  fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                  background: 'linear-gradient(135deg, var(--text) 30%, var(--accent) 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                Crafting digital experiences
              </h2>
            </motion.div>

            {/* Stat cards grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease, delay: i * 0.08 }}
                  className="glow-card p-5"
                  style={{ background: statGradients[i] }}
                >
                  <p
                    className="text-3xl sm:text-4xl font-extrabold mb-1.5"
                    style={{ color: statColors[i] }}
                  >
                    <CountUp value={s.value} />
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-faint)' }}>
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: bio + metadata */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
              className="text-base leading-relaxed mb-10"
              style={{ color: 'var(--text-muted)', lineHeight: 1.85, fontSize: '1.05rem' }}
            >
              {profile?.bio ?? 'Full Stack Developer with 7+ years of experience designing and building scalable web and mobile applications. I love bringing ideas to life with thoughtful design and code, making things that are fast, modern, and easy to use.'}
            </motion.p>

            {/* Metadata rows */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl overflow-hidden"
              style={{ border: '1px solid var(--border)' }}
            >
              {[...metaRows].map((row, i) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between px-5 py-4"
                  style={{
                    borderBottom: i < metaRows.length - 1 ? '1px solid var(--border)' : 'none',
                    background: i % 2 === 0 ? 'var(--surface)' : 'transparent',
                  }}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-faint)' }}>
                    {row.key}
                  </span>
                  <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{row.value}</span>
                </div>
              ))}

              {/* Contacts */}
              {contacts.map(({ icon: Icon, label, href, external }, i) => (
                <div
                  key={label}
                  className="flex items-center justify-between px-5 py-4"
                  style={{
                    borderTop: '1px solid var(--border)',
                    background: (metaRows.length + i) % 2 === 0 ? 'var(--surface)' : 'transparent',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--text-faint)' }} />
                  {href ? (
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-medium transition-colors"
                      style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{label}</span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
