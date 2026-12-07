'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Images } from 'lucide-react';
import dynamic from 'next/dynamic';
import type { Project, ProjectImage } from '@/types';

const ProjectGallery = dynamic(() => import('./ProjectGallery'), { ssr: false });

const FILTERS = ['All', 'Web', 'Mobile'];

const ease = [0.16, 1, 0.3, 1] as const;

interface Props {
  projects: Project[];
  projectImages?: Record<string, ProjectImage[]>;
}

interface GalleryState {
  project: Project;
  images: ProjectImage[];
  initialIndex: number;
}

export default function Projects({ projects, projectImages = {} }: Props) {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [gallery, setGallery] = useState<GalleryState | null>(null);

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  const visible = showAll ? filtered : filtered.slice(0, 6);

  function openGallery(project: Project, initialIndex = 0) {
    const images = projectImages[project.id] ?? [];
    if (images.length === 0) return;
    setGallery({ project, images, initialIndex });
  }

  return (
    <>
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
              <span className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>Projects</span>
            </div>
            <span className="section-label" style={{ color: 'var(--text-faint)' }}>06 — Selected Work</span>
          </motion.div>

          {/* Heading + filter row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease }}
            >
              <h2
                className="font-extrabold tracking-tight leading-[1.05] mb-4"
                style={{
                  fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                  background: 'linear-gradient(135deg, var(--text) 30%, var(--accent) 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                Passion projects
              </h2>
              <p className="text-base max-w-sm leading-relaxed" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                A curated selection of work spanning web apps, mobile interfaces, and SaaS dashboards.
              </p>
            </motion.div>

            {/* Filter tabs */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex items-center gap-2 flex-shrink-0 p-1 rounded-xl"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => { setFilter(f); setShowAll(false); }}
                  className="text-sm font-semibold px-5 py-2 rounded-lg transition-all"
                  style={{
                    background: filter === f
                      ? 'linear-gradient(135deg, var(--accent) 0%, #6D75F0 100%)'
                      : 'transparent',
                    color: filter === f ? '#fff' : 'var(--text-muted)',
                    boxShadow: filter === f ? '0 2px 10px rgba(129,140,248,0.3)' : 'none',
                    cursor: 'pointer',
                    border: 'none',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {f}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Project grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => {
                const images = projectImages[project.id] ?? [];
                const hasImages = images.length > 0;
                const coverImage = images[0]?.url;
                const displayIndex = filtered.indexOf(project);

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease }}
                    className="glow-card overflow-hidden"
                  >
                    {/* Project image */}
                    {hasImages && (
                      <div
                        className="w-full aspect-video overflow-hidden cursor-pointer relative group"
                        onClick={() => openGallery(project, 0)}
                      >
                        <img
                          src={coverImage}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-300 flex items-center justify-center">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileHover={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{
                              background: 'rgba(13,16,32,0.85)',
                              border: '1px solid rgba(129,140,248,0.3)',
                              color: 'var(--accent)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              backdropFilter: 'blur(8px)',
                            }}
                          >
                            <Images className="w-3.5 h-3.5" />
                            View {images.length} photo{images.length > 1 ? 's' : ''}
                          </motion.div>
                        </div>
                      </div>
                    )}

                    {/* Card body */}
                    <div className="p-5 sm:p-6">
                      {/* Number */}
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-md"
                          style={{
                            background: 'rgba(129,140,248,0.1)',
                            color: 'var(--accent)',
                            border: '1px solid rgba(129,140,248,0.2)',
                          }}
                        >
                          #{String(displayIndex + 1).padStart(2, '0')}
                        </span>
                        <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
                      </div>

                      <h3 className="text-xl font-bold mb-3 leading-tight" style={{ color: 'var(--text)' }}>
                        {project.title}
                      </h3>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="accent-badge">{project.category}</span>
                        {project.tech_stack.slice(0, 3).map(t => (
                          <span key={t} className="skill-pill" style={{ fontSize: '0.7rem', padding: '2px 10px' }}>{t}</span>
                        ))}
                      </div>

                      <p className="text-sm leading-relaxed mb-5 line-clamp-2" style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}>
                        {project.description}
                      </p>

                      {/* Links */}
                      <div className="flex flex-wrap gap-3">
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all"
                            style={{
                              background: 'rgba(52,211,153,0.1)',
                              border: '1px solid rgba(52,211,153,0.25)',
                              color: 'var(--accent-2)',
                              textDecoration: 'none',
                            }}
                            onMouseEnter={e => {
                              (e.currentTarget as HTMLElement).style.background = 'rgba(52,211,153,0.18)';
                            }}
                            onMouseLeave={e => {
                              (e.currentTarget as HTMLElement).style.background = 'rgba(52,211,153,0.1)';
                            }}
                          >
                            Live Demo
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all"
                            style={{
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border-light)',
                              color: 'var(--text-muted)',
                              textDecoration: 'none',
                            }}
                            onMouseEnter={e => {
                              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(129,140,248,0.4)';
                              (e.currentTarget as HTMLElement).style.color = 'var(--text)';
                            }}
                            onMouseLeave={e => {
                              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-light)';
                              (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                            }}
                          >
                            <Github className="w-3.5 h-3.5" />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Show All / Less */}
          {filtered.length > 6 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex justify-center"
            >
              <button onClick={() => setShowAll(!showAll)} className="ios-btn-secondary">
                {showAll ? 'Show Less' : `Show All ${filtered.length} Projects →`}
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Lightbox gallery */}
      <AnimatePresence>
        {gallery && (
          <ProjectGallery
            images={gallery.images}
            initialIndex={gallery.initialIndex}
            projectTitle={gallery.project.title}
            onClose={() => setGallery(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
