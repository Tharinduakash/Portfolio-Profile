'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Download } from 'lucide-react';
import { CV_URL, experience } from '@/data/portfolio';
import { EASE, Reveal, SectionHeader, trackSpotlight } from '@/components/motion';

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  // The timeline rail fills in as you scroll through the list.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" className="relative px-5 py-28 md:px-8 md:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader
              eyebrow="Experience"
              title="Where I've"
              highlight="worked."
              lede="Industry, research and client work — the places I've learned the most."
            />
            <Reveal delay={0.15} className="-mt-6">
              <a
                href={CV_URL}
                download
                className="group inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-2"
              >
                <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                Full resume (PDF)
              </a>
            </Reveal>
          </div>

          <ol ref={listRef} className="relative space-y-6 pl-8 md:pl-10">
            {/* rail */}
            <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[11px]" />
            <motion.span
              aria-hidden
              style={{ scaleY: fill }}
              className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-primary to-accent md:left-[11px]"
            />

            {experience.map((job, i) => (
              <motion.li
                key={job.role}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
                className="relative"
              >
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.2 }}
                  className="absolute -left-8 top-8 grid size-[15px] place-items-center rounded-full border border-primary/50 bg-background md:-left-10 md:size-[23px]"
                >
                  <span className="size-[7px] rounded-full bg-primary md:size-[9px]" />
                </motion.span>

                <div
                  onMouseMove={trackSpotlight}
                  className="spotlight group rounded-3xl border border-border bg-surface p-7 transition-colors duration-500 hover:border-border-strong md:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight">{job.role}</h3>
                      <p className="mt-1 text-sm text-primary">{job.org}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {job.type}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{job.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-[9px] h-px w-3 shrink-0 bg-primary transition-all duration-500 group-hover:w-4" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {job.tech.map((t) => (
                      <li key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
