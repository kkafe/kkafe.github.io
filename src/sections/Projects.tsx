/*
 * Projets réalisés, présentés en carrousel : le projet actif au centre, les deux voisins en retrait sur les côtés.
 * On change de projet avec les flèches, les points, le clavier, un glissement du doigt ou un clic sur une carte du fond.
 * Un clic sur une capture l'agrandit.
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
            srcSet={p.imageSet}
            sizes="(min-width: 768px) 38rem, 80vw"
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
              <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 self-end font-medium whitespace-nowrap text-accent">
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
  const n = projects.length;
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<Project | null>(null);
  const swipeX = useRef<number | null>(null);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  // Un lien « #projet-… » (depuis une compétence) amène ce projet au centre
  useEffect(() => {
    const fromHash = () => {
      const i = projects.findIndex((p) => `#${p.id}` === location.hash);
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  /** Place de chaque carte : 0 au centre, -1 à gauche, 1 à droite, au-delà cachée derrière. */
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const arrow =
    'absolute top-1/2 z-20 hidden size-12 md:grid -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface shadow-[0_8px_24px_-12px_rgba(31,28,24,0.35)] transition-[border-color,transform] duration-200 hover:border-ink/30 active:scale-[0.96]';

  return (
    <section id="projets" data-mood="projets" aria-labelledby="projets-title" className="mood-panel overflow-x-clip">
      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeader
          id="projets-title"
          label="Projets"
          title="Projets réalisés"
          intro="Des projets réalisés pendant ma formation, et ce portfolio : des applications menées en équipe pour des clients, une base de données et un jeu vidéo. Cliquez sur une capture pour l’agrandir."
        />

        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          role="region"
          aria-roledescription="carrousel"
          aria-label="Carrousel des projets"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
          }}
          onPointerDown={(e) => { swipeX.current = e.clientX; }}
          onPointerUp={(e) => {
            if (swipeX.current === null) return;
            const dx = e.clientX - swipeX.current;
            swipeX.current = null;
            if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
          }}
          className="relative mt-14 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent"
        >
          {/* Toutes les cartes sont empilées au même endroit ; leur place dépend de leur écart avec le projet actif */}
          <div className="grid touch-pan-y [--peek:74%] [--side-opacity:0.3] md:[--peek:62%] md:[--side-opacity:0.45] [&>*]:[grid-area:1/1]">
            {projects.map((p, i) => {
              const d = offsetOf(i);
              const center = d === 0;
              const side = Math.abs(d) === 1;
              return (
                <div
                  key={p.id}
                  aria-roledescription="diapositive"
                  aria-label={`${i + 1} sur ${n} : ${p.title}`}
                  aria-hidden={!center}
                  inert={!center}
                  style={{
                    transform: `translateX(calc(${d} * var(--peek))) scale(${center ? 1 : side ? 0.8 : 0.65})`,
                    opacity: center ? 1 : side ? 'var(--side-opacity)' : 0,
                    zIndex: center ? 10 : side ? 5 : 1,
                  }}
                  className={`mx-auto w-[86%] max-w-[40rem] self-center rounded-2xl transition-[transform,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-150 ${
                    center ? 'shadow-[0_30px_60px_-36px_rgba(31,28,24,0.45)]' : ''
                  }`}
                >
                  <ProjectCard p={p} onZoom={setZoom} />
                </div>
              );
            })}
          </div>

          {/* Un clic sur une carte du fond l'amène au centre */}
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              tabIndex={-1}
              aria-hidden
              onClick={() => go(active + d)}
              className={`absolute inset-y-0 z-[6] hidden w-[18%] cursor-pointer md:block ${d < 0 ? 'left-0' : 'right-0'}`}
            />
          ))}

          <button type="button" onClick={() => go(active - 1)} aria-label="Projet précédent" className={`${arrow} left-0 md:left-[6%]`}>
            <Chevron dir="left" />
          </button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Projet suivant" className={`${arrow} right-0 md:right-[6%]`}>
            <Chevron dir="right" />
          </button>
        </m.div>

        {/* Points de position (et flèches sur téléphone) */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(active - 1)} aria-label="Projet précédent" className="mr-2 grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface active:scale-[0.96] md:hidden">
            <Chevron dir="left" />
          </button>
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Voir le projet ${p.title}`}
              aria-current={i === active}
              className="grid size-6 cursor-pointer place-items-center"
            >
              <span className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${i === active ? 'w-6 bg-accent' : 'w-2 bg-ink/25'}`} />
            </button>
          ))}
          <button type="button" onClick={() => go(active + 1)} aria-label="Projet suivant" className="ml-2 grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface active:scale-[0.96] md:hidden">
            <Chevron dir="right" />
          </button>
          <p className="sr-only" aria-live="polite">
            Projet {active + 1} sur {n} : {projects[active].title}
          </p>
        </div>
      </div>
      <Lightbox project={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}
