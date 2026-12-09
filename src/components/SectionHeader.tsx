import { m } from 'motion/react';
import { ease, inView } from '../animations/variants';

/** En-tête de section : le titre, puis une phrase d'introduction facultative. */
export default function SectionHeader({ id, title, intro }: { id: string; label?: string; title: string; intro?: string }) {
  return (
    <m.header
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      className="max-w-2xl"
    >
      <m.h2
        id={id}
        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
        className="text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight font-semibold tracking-[-0.015em]"
      >
        {title}
      </m.h2>
      {intro && (
        <m.p variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }} className="mt-4 max-w-[34rem] text-[1.1rem] text-muted">
          {intro}
        </m.p>
      )}
    </m.header>
  );
}
