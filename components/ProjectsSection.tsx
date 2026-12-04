'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Database,
  Github,
  Hotel,
  Pill,
  Plane,
  TreePalm,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { otherProjects, projects, socials, type Project, type ProjectCategory } from '@/data/portfolio';
import { EASE, Reveal, SectionHeader } from '@/components/motion';
import { cn } from '@/lib/utils';

const glyphs: Record<Project['glyph'], LucideIcon> = {
  hotel: Hotel,
  villa: TreePalm,
  book: BookOpen,
  compass: Compass,
  chart: TrendingUp,
  pill: Pill,
  database: Database,
  plane: Plane,
};

const statusStyle: Record<Project['status'], string> = {
  Live: 'text-success border-success/30 bg-success/10',
  Research: 'text-primary border-primary/30 bg-primary/10',
  Published: 'text-accent border-accent/30 bg-accent/10',
  Completed: 'text-muted-foreground border-border bg-surface-2',
  'In progress': 'text-amber-500 border-amber-500/30 bg-amber-500/10',
};

const filters: ('All' | ProjectCategory)[] = ['All', 'Web', 'AI & Research', 'Data'];

/* ─── Generated cover art (no stock images needed) ─────────────────────── */
function Cover({ project, large, image }: { project: Project; large?: boolean; image?: string }) {
  const Icon = glyphs[project.glyph];
  const [a, b] = project.palette;

  if (image) {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl border border-border bg-surface-2',
          large ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]' : 'aspect-[16/9]',
        )}
      >
        <Image
          src={image}
          alt={`${project.title} screenshot`}
          fill
          sizes={large ? '(min-width: 1024px) 640px, 100vw' : '(min-width: 768px) 560px, 100vw'}
          className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        />
        {/* soft shade so the label stays readable on any screenshot */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: `linear-gradient(140deg, ${a}66, transparent 50%, ${b}66)` }}
        />
        <span className="absolute bottom-4 left-5 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/85">
          {project.kicker}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-border',
        large ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]' : 'aspect-[16/9]',
      )}
      style={{
        background: `radial-gradient(120% 120% at 0% 0%, ${a}55 0%, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${b}55 0%, transparent 55%), var(--surface-2)`,
      }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
      {/* orbiting rings */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 transition-transform duration-[1.2s] ease-out group-hover:scale-110"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 size-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 transition-transform duration-[1.2s] ease-out group-hover:scale-125"
      />
      <div className="absolute inset-0 grid place-items-center">
        <span
          className="grid size-20 place-items-center rounded-3xl border border-white/15 text-white shadow-2xl backdrop-blur-md transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:rotate-[-6deg] group-hover:scale-110"
          style={{ background: `linear-gradient(140deg, ${a}, ${b})`, boxShadow: `0 20px 60px -15px ${a}` }}
        >
          <Icon className="size-9" strokeWidth={1.6} />
        </span>
      </div>
      <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/60">
        {project.kicker}
      </span>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
        >
          Visit site
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-4 py-2 text-xs font-medium transition-colors duration-300 hover:bg-surface-2"
        >
          <Github className="size-3.5" />
          Source
        </a>
      )}
    </div>
  );
}

/* ─── Card with 3D tilt + cursor spotlight ─────────────────────────────── */
function ProjectCard({ project, large, image }: { project: Project; large?: boolean; image?: string }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 150, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set(x);
    py.set(y);
    e.currentTarget.style.setProperty('--mx', `${x * 100}%`);
    e.currentTarget.style.setProperty('--my', `${y * 100}%`);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{ duration: 0.6, ease: EASE }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className={cn(
        'spotlight group relative rounded-3xl border border-border bg-surface p-3 transition-colors duration-500 hover:border-border-strong',
        large && 'md:col-span-2',
      )}
    >
      <div className={cn('grid gap-6', large && 'lg:grid-cols-[1.15fr_1fr] lg:gap-8')}>
        <Cover project={project} large={large} image={image} />

        <div className={cn('flex flex-col px-3 pb-4', large ? 'lg:py-6 lg:pr-6' : '')}>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                statusStyle[project.status],
              )}
            >
              {project.status === 'Live' && (
                <span className="mr-1.5 inline-block size-1.5 animate-pulse rounded-full bg-current align-middle" />
              )}
              {project.status}
            </span>
            {project.client && (
              <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Client work
              </span>
            )}
          </div>

          <h3
            className={cn(
              'mt-4 font-display font-bold tracking-tight',
              large ? 'text-2xl md:text-3xl' : 'text-xl',
            )}
          >
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">{project.description}</p>

          {large && project.highlights.length > 0 && (
            <ul className="mt-5 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-foreground/85">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <li key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ images = {} }: { images?: Record<string, string> }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );
  const visibleOther = useMemo(
    () => (filter === 'All' ? otherProjects : otherProjects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="relative px-5 py-28 md:px-8 md:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Selected work"
            title="Projects I'm"
            highlight="proud of."
            lede="Client websites in production, and research that turns forecasting models into usable products."
          />

          <Reveal className="md:mb-16">
            <div role="tablist" aria-label="Filter projects" className="inline-flex flex-wrap gap-1 rounded-full border border-border bg-surface p-1">
              {filters.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300',
                    filter === f ? 'text-background' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {filter === f && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 -z-0 rounded-full bg-foreground"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} image={images[p.id]} large={filter === 'All' ? i === 0 : visible.length === 1} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* More projects */}
        <AnimatePresence mode="wait">
          {visibleOther.length > 0 && (
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-20"
            >
              <Reveal>
                <h3 className="font-display text-2xl font-bold tracking-tight">More projects</h3>
              </Reveal>
              <ul className="mt-6 border-t border-border">
                {visibleOther.map((p, i) => {
                  const href = p.demo ?? p.repo;
                  return (
                    <Reveal as="li" key={p.id} delay={i * 0.06} className="border-b border-border">
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid gap-2 py-6 transition-colors md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-8"
                      >
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{p.kicker}</p>
                          <p className="mt-1 font-display text-lg font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                            {p.title}
                          </p>
                        </div>
                        <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                        <span className="hidden size-11 place-items-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background md:grid">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </a>
                    </Reveal>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal className="mt-14 text-center">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="size-4" />
            See everything on GitHub
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
