import { m } from 'motion/react';
import portrait from '../assets/images/profile-photo.webp';
import { intro, person } from '../data/content';
import { ArrowIcon, DownloadIcon, PinIcon } from '../components/UiIcons';
import { GithubLogo, LinkedinLogo, MailLogo } from '../components/SocialLogos';
import { ease } from '../animations/variants';

const appear = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

export default function Hero() {

  return (
    <section id="top" data-mood="base" aria-labelledby="hero-title" className="relative overflow-hidden">

      <div className="relative mx-auto grid min-h-[100svh] w-full max-w-6xl items-center gap-14 px-5 pt-28 pb-20 sm:px-8 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div>
          <m.h1 {...appear(0.2)} id="hero-title" className="text-[clamp(2.8rem,1.6rem+4.6vw,5.2rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
            {person.firstName} {person.lastName}
          </m.h1>
          <m.p {...appear(0.3)} className="mt-3 text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-medium text-accent">
            {person.title}
          </m.p>
          <m.p {...appear(0.4)} className="mt-6 max-w-[46ch] text-[1.12rem] leading-relaxed text-muted">
            {intro}
          </m.p>

          <m.div {...appear(0.5)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projets" className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-on-accent transition-[transform,opacity] duration-200 hover:opacity-90 active:scale-[0.98]">
              Voir mes projets
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={person.cv} download="CV-Kiliane-Kafe.pdf" className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-medium transition-[transform,border-color] duration-200 hover:border-ink/30 active:scale-[0.98]">
              <DownloadIcon /> Télécharger mon CV
            </a>
          </m.div>

          <m.ul {...appear(0.6)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem] text-muted">
            <li className="flex items-center gap-2"><PinIcon /> {person.location}</li>
            <li><a href={person.linkedin} className="flex items-center gap-2 transition-colors hover:text-ink"><LinkedinLogo /> LinkedIn</a></li>
            <li><a href={person.github} className="flex items-center gap-2 transition-colors hover:text-ink"><GithubLogo /> GitHub</a></li>
            <li><a href={`mailto:${person.email}`} className="flex items-center gap-2 transition-colors hover:text-ink"><MailLogo /> E-mail</a></li>
          </m.ul>
        </div>

        <div className="relative mx-auto w-[78%] max-w-[380px] md:mr-0 md:w-full">
          <m.div
            initial={{ opacity: 0, clipPath: 'inset(8% 8% 8% 8% round 24px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
            transition={{ duration: 1.2, ease, delay: 0.3 }}
            className="overflow-hidden rounded-3xl border border-line bg-subtle shadow-[0_24px_48px_-32px_rgba(31,28,24,0.35)]"
          >
            <m.img
              src={portrait}
              alt={`Portrait de ${person.firstName} ${person.lastName}`}
              width={337}
              height={411}
              fetchPriority="high"
              decoding="async"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease, delay: 0.3 }}
              className="aspect-[337/411] w-full object-cover"
            />
          </m.div>
        </div>
      </div>

      <m.a
        href="#profil"
        aria-label="Descendre vers le profil"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted md:block"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
      </m.a>
    </section>
  );
}
