import { m } from 'motion/react';
import type { PointerEvent } from 'react';
import { projects, type Project } from '../data/content';
import TechLogo from '../components/TechLogo';
import SectionHeader from '../components/SectionHeader';
import { ArrowIcon } from '../components/UiIcons';
import CompetenceLinks from '../components/CompetenceLinks';
import { fadeUp, inView, stagger } from '../animations/variants';

/** Carte de projet : se soulève au survol, un léger halo suit la souris et un trait d'accent se trace en haut. */
function ProjectCard({ p, n }: { p: Project; n: number }) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <article
      id={p.id}
      onPointerMove={onMove}
      className="proof-target group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors duration-200 hover:border-ink/25"
    >
      {p.image && (
        <img src={p.image} alt={`Capture d’écran du projet ${p.title}`} loading="lazy" decoding="async" className="-mx-7 -mt-7 mb-6 aspect-[16/9] w-[calc(100%+3.5rem)] max-w-none object-cover" />
      )}
      <p className="text-[0.92rem] text-muted">{p.category}</p>
      <h3 className="mt-2 text-[1.45rem] leading-snug font-semibold tracking-[-0.01em]">{p.title}</h3>
      {p.context && <p className="mt-1 text-[0.95rem] text-muted">{p.context}</p>}
      <p className="mt-4 leading-relaxed">{p.description}</p>
      {p.highlights && (
        <ul className="mt-4 grid gap-2 text-[0.97rem] text-muted">
          {p.highlights.map((h) => (
            <li key={h} className="relative pl-5">
              <span aria-hidden className="absolute top-[0.7em] left-0 size-1.5 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
      )}
      <CompetenceLinks anchorId={p.id} />
      {(p.tech || p.link) && (
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="flex flex-wrap gap-2">
            {p.tech?.map((name) => (
              <span key={name} className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1 text-[0.85rem]">
                <TechLogo name={name} size={16} /> {name}
              </span>
            ))}
          </span>
          {p.link && (
            <a href={p.link.href} className="inline-flex items-center gap-1.5 font-medium text-accent">
              {p.link.label} <ArrowIcon />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projets" data-mood="projets" aria-labelledby="projets-title" className="mood-panel">
      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeader id="projets-title" label="Projets" title="Projets réalisés" intro="Des projets réalisés dans le cadre de ma formation : des applications menées en équipe avec des clients, un jeu vidéo et une simulation." />
        <m.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={inView} className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <m.div key={p.title} variants={fadeUp} className="h-full">
              <ProjectCard p={p} n={i + 1} />
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
