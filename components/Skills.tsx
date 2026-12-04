'use client';

import { motion } from 'framer-motion';
import { marqueeTech, skillGroups } from '@/data/portfolio';
import { EASE, Reveal, SectionHeader, trackSpotlight } from '@/components/motion';
import { cn } from '@/lib/utils';

function Marquee() {
  const items = [...marqueeTech, ...marqueeTech];
  return (
    <div className="marquee-wrap relative mb-16 overflow-hidden border-y border-border py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="marquee flex w-max gap-12">
        {items.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex items-center gap-12 whitespace-nowrap font-display text-2xl font-bold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
            aria-hidden={i >= marqueeTech.length}
          >
            {t}
            <span className="size-1.5 rounded-full bg-primary/50" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-28 md:px-8 md:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Skills"
          title="The toolkit I"
          highlight="build with."
          lede="Languages, frameworks and platforms I use across web development, machine learning and data engineering."
        />
      </div>

      <Reveal>
        <Marquee />
      </Reveal>

      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, gi) => (
          <motion.div
            key={g.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: (gi % 3) * 0.08, ease: EASE }}
            onMouseMove={trackSpotlight}
            className={cn(
              'spotlight group flex flex-col rounded-3xl border border-border bg-surface p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-border-strong',
            )}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-lg font-bold">{g.label}</h3>
              <span className="font-mono text-xs text-muted-foreground">
                {String(gi + 1).padStart(2, '0')}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">{g.blurb}</p>

            <motion.ul
              className="mt-6 flex flex-wrap gap-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.2 } } }}
            >
              {g.skills.map((s) => (
                <motion.li
                  key={s}
                  variants={{
                    hidden: { opacity: 0, scale: 0.85 },
                    show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } },
                  }}
                  className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/85 transition-colors duration-300 hover:border-primary/50 hover:text-primary"
                >
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
