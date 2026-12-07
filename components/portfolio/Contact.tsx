'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Github, ArrowUpRight } from 'lucide-react';
import type { Profile } from '@/types';
import type { ElementType } from 'react';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Contact({ profile }: { profile: Profile | null }) {
  const contacts = [
    profile?.email  && { icon: Mail,   label: profile.email,  href: `mailto:${profile.email}`,  desc: 'Email',  color: 'var(--accent)'   },
    profile?.phone  && { icon: Phone,  label: profile.phone,  href: `tel:${profile.phone}`,      desc: 'Phone',  color: 'var(--accent-2)' },
    profile?.github && { icon: Github, label: profile.github.replace('https://github.com/', 'github.com/'), href: profile.github, desc: 'GitHub', color: 'var(--accent)', external: true },
  ].filter(Boolean) as { icon: ElementType; label: string; href: string; desc: string; color: string; external?: boolean }[];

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
              style={{ background: 'linear-gradient(to bottom, var(--accent-3), var(--accent))' }}
            />
            <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>Contact</span>
          </div>
          <span className="section-label" style={{ color: 'var(--text-faint)' }}>08 — Get in Touch</span>
        </motion.div>

        {/* Available line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="flex items-center gap-2.5 mb-8"
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: 'var(--accent-2)', animation: 'pulse-dot 2s ease-in-out infinite' }}
          />
          <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
            Currently available for new projects
          </span>
        </motion.div>

        {/* Giant heading */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease }}
          className="mb-6"
        >
          <h2
            className="font-extrabold tracking-tight leading-[0.95]"
            style={{
              fontSize: 'clamp(4rem, 14vw, 11rem)',
              background: 'linear-gradient(135deg, var(--text) 0%, rgba(238,242,255,0.7) 40%, var(--accent) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
            }}
          >
            Say hello
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease, delay: 0.1 }}
          className="text-base leading-relaxed mb-14 max-w-xl"
          style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}
        >
          I&apos;m currently open to new opportunities. Whether you have a project in mind, a question, or just want to say hi — my inbox is always open.
        </motion.p>

        {/* Contact cards */}
        <div className="space-y-4">
          {contacts.map(({ icon: Icon, label, href, desc, color, external }, i) => (
            <motion.a
              key={label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: i * 0.1 }}
              href={href}
              target={external ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="glow-card flex items-center gap-5 p-5 sm:p-6 group"
              style={{ textDecoration: 'none', display: 'flex' }}
            >
              {/* Icon bubble */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${color}18`,
                  border: `1px solid ${color}30`,
                }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-faint)' }}>
                  {desc}
                </p>
                <p className="text-base sm:text-lg font-semibold truncate transition-colors group-hover:text-white" style={{ color: 'var(--text-muted)' }}>
                  {label}
                </p>
              </div>

              <ArrowUpRight
                className="w-5 h-5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color }}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
