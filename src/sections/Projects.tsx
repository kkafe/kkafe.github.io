/*
 * Projets réalisés, présentés en carrousel.
 * Ordinateur : deux projets visibles à la fois ; téléphone : un projet, on fait glisser du doigt.
 * Les flèches, le clavier et le glissement font défiler les projets ; un clic sur une capture l'agrandit.
 */
import { m } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { projects, type Project } from '../data/content';
import TechLogo from '../components/TechLogo';
import SectionHeader from '../components/SectionHeader';
import { ArrowIcon } from '../components/UiIcons';
import CompetenceLinks from '../components/CompetenceLinks';
import { fadeUp, inView } from '../animations/variants';

const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

function ProjectCard({ p, onZoom }: { p: Project; onZoom: (p: Project) => void }) {
  return (
    <article id={p.id} className="proof-target flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      {p.image && (
        <button
          type="button"
          onClick={() => onZoom(p)}
          aria-label={`Agrandir la capture du projet ${p.title}`}
          className="group block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-line bg-subtle p-4"
        >
          <img
            src={p.image}
            alt={p.imageAlt ?? `Capture d’écran du projet ${p.title}`}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02] ${p.pixelArt ? '[image-rendering:pixelated]' : ''}`}
          />
        </button>
      )}
      <div className="flex flex-1 flex-col p-7">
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
      </div>
    </article>
  );
}

/** Capture agrandie, dans une fenêtre qui se ferme avec Échap, le bouton ou un clic à côté. */
function Lightbox({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={project ? `Capture du projet ${project.title}` : undefined}
      className="info-card m-auto max-h-[92vh] max-w-[94vw] overflow-visible bg-transparent p-0"
    >
      {project?.image && (
        <figure className="relative">
          <img
            src={project.image}
            alt={project.imageAlt ?? ''}
            className={`max-h-[84vh] w-auto max-w-[94vw] rounded-xl bg-surface object-contain ${project.pixelArt ? 'min-h-[60vh] [image-rendering:pixelated]' : ''}`}
          />
          <figcaption className="mt-3 text-center text-[0.95rem] text-white">{project.title}</figcaption>
          <button
            type="button"
            onClick={onClose}
            className="absolute -top-3 -right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-surface text-ink shadow-md"
            aria-label="Fermer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </figure>
      )}
    </dialog>
  );
}

export default function Projects() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const [zoom, setZoom] = useState<Project | null>(null);
  const last = Math.max(0, projects.length - perView);

  // Position actuelle, recalculée quand on fait défiler (doigt, souris, flèches ou lien vers un projet)
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const item = el.firstElementChild as HTMLElement | null;
        if (!item) return;
        const step = item.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0');
        setPerView(Math.max(1, Math.round((el.clientWidth + 1) / step)));
        setIndex(Math.round(el.scrollLeft / step));
      });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const item = el?.children[Math.max(0, i)] as HTMLElement | undefined;
    if (el && item) el.scrollTo({ left: item.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft, behavior: 'smooth' });
  }, []);

  return (
    <section id="projets" data-mood="projets" aria-labelledby="projets-title" className="mood-panel">
      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            id="projets-title"
            label="Projets"
            title="Projets réalisés"
            intro="Des projets réalisés pendant ma formation : des applications menées en équipe pour des clients, une base de données et un jeu vidéo. Cliquez sur une capture pour l’agrandir."
          />
          <div className="flex items-center gap-3">
            <p className="min-w-[3.5rem] text-center text-[0.95rem] text-muted tabular-nums" aria-live="polite">
              {Math.min(index + 1, projects.length)} / {projects.length}
            </p>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index <= 0}
              aria-controls="projets-liste"
              aria-label="Projet précédent"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface transition-[border-color,opacity] duration-200 hover:border-ink/30 active:scale-[0.96] disabled:cursor-default disabled:opacity-40"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index >= last}
              aria-controls="projets-liste"
              aria-label="Projet suivant"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface transition-[border-color,opacity] duration-200 hover:border-ink/30 active:scale-[0.96] disabled:cursor-default disabled:opacity-40"
            >
              <Chevron dir="right" />
            </button>
          </div>
        </div>

        <m.div variants={fadeUp} initial="hidden" whileInView="show" viewport={inView} className="mt-12" role="region" aria-roledescription="carrousel" aria-label="Projets réalisés">
          <ul
            ref={track}
            id="projets-liste"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
              if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
            }}
            className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {projects.map((p, i) => (
              <li
                key={p.id}
                aria-roledescription="diapositive"
                aria-label={`${i + 1} sur ${projects.length} : ${p.title}`}
                className="w-[88%] shrink-0 snap-start sm:w-[70%] lg:w-[calc(50%-12px)]"
              >
                <ProjectCard p={p} onZoom={setZoom} />
              </li>
            ))}
          </ul>
        </m.div>
      </div>
      <Lightbox project={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}
