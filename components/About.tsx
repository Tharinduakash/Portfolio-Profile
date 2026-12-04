'use client';

import { motion } from 'framer-motion';
import { Award, BrainCircuit, GraduationCap, LineChart, Code2 } from 'lucide-react';
import { certifications, education, profile, stats } from '@/data/portfolio';
import { CountUp, Reveal, SectionHeader, staggerChild, staggerParent, trackSpotlight } from '@/components/motion';

const pillars = [
  {
    Icon: Code2,
    title: 'Full-stack engineering',
    body: 'Production Next.js and React apps with server rendering, clean APIs and Postgres — shipped for real clients.',
  },
  {
    Icon: BrainCircuit,
    title: 'Machine learning & AI',
    body: 'Forecasting with ARIMA/SARIMAX, NLP and LLM pipelines, from notebook to deployed web app.',
  },
  {
    Icon: LineChart,
    title: 'Data & analytics',
    body: 'Warehousing with Snowflake and Databricks, and Power BI dashboards that make results easy to act on.',
  },
];

export function About() {
  return (
    <section id="about" className="relative px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About"
          title="Engineering meets"
          highlight="data science."
          lede="I like problems that sit between software and data — where a good model only matters once it's in a product people can use."
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* Bio + stats */}
          <div>
            <Reveal>
              <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m <span className="font-medium text-foreground">{profile.name}</span>, a final-year Computer
                  Science student at the University of Kelaniya, specialising in Data Science. I spent six months as a
                  frontend software engineering intern at Un4cus, building an AI-integrated Point of Sale system with
                  Next.js and React.
                </p>
                <p>
                  Alongside my degree I build production websites for hospitality and travel businesses, and research
                  forecasting systems — including a group research paper on medical drug-sales prediction, published by IEEE, and my
                  final-year hybrid AI framework for stock market prediction.
                </p>
              </div>
            </Reveal>

            <motion.dl
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
            >
              {stats.map((s) => (
                <motion.div key={s.label} variants={staggerChild} className="bg-background p-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-4xl font-bold tracking-tight">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <p className="mt-2 text-xs leading-snug text-muted-foreground">{s.label}</p>
                </motion.div>
              ))}
            </motion.dl>
          </div>

          {/* Education + certifications */}
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div
                onMouseMove={trackSpotlight}
                className="spotlight ring-gradient rounded-3xl border border-border bg-surface p-7"
              >
                <h3 className="flex items-center gap-2.5 font-display text-lg font-bold">
                  <GraduationCap className="size-5 text-primary" />
                  Education
                </h3>
                <ol className="mt-6 space-y-6 border-l border-border pl-6">
                  {education.map((e) => (
                    <li key={e.title} className="relative">
                      <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-surface" />
                      <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                      <p className="mt-1 font-medium leading-snug">{e.title}</p>
                      <p className="text-sm text-muted-foreground">{e.org}</p>
                      {e.note && <p className="mt-1 text-xs text-muted-foreground">{e.note}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div
                onMouseMove={trackSpotlight}
                className="spotlight rounded-3xl border border-border bg-surface p-7"
              >
                <h3 className="flex items-center gap-2.5 font-display text-lg font-bold">
                  <Award className="size-5 text-primary" />
                  Certifications
                </h3>
                <ul className="mt-5 divide-y divide-border">
                  {certifications.map((c) => (
                    <li key={c.title} className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                      <div>
                        <p className="text-sm font-medium leading-snug">{c.title}</p>
                        <p className="text-xs text-muted-foreground">{c.issuer}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {c.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* What I do */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-20 grid gap-4 md:grid-cols-3"
        >
          {pillars.map(({ Icon, title, body }) => (
            <motion.div
              key={title}
              variants={staggerChild}
              onMouseMove={trackSpotlight}
              className="spotlight group rounded-3xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-border-strong"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
