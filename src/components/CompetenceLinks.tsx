/* Liens d'un projet ou d'une expérience vers les compétences qu'il prouve (ouvre la bonne compétence). */
import { competencesFor } from '../data/content';
import { OPEN_COMPETENCE_EVENT } from './SkillsAccordion';

export default function CompetenceLinks({ anchorId }: { anchorId: string }) {
  const list = competencesFor(anchorId);
  if (!list.length) return null;
  return (
    <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[0.95rem]">
      <p className="text-muted">Compétences mobilisées</p>
      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        {list.map((c) => (
          <li key={c.id}>
            <a
              href={`#competence-${c.id}`}
              onClick={() => window.dispatchEvent(new CustomEvent(OPEN_COMPETENCE_EVENT, { detail: c.id }))}
              className="font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
            >
              {c.verb}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
