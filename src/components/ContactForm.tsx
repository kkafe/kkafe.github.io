/*
 * Formulaire de contact. Le site est statique (GitHub Pages) : à l'envoi, le formulaire ouvre la messagerie
 * du visiteur avec le message déjà rédigé pour moi (lien mailto). Aucun service extérieur, rien à activer.
 * Pour les visiteurs qui utilisent Gmail dans le navigateur, un lien ouvre le même message dans Gmail.
 */
import { useState, type FormEvent } from 'react';
import { person } from '../data/content';

type Draft = { subject: string; body: string };
type Values = { name: string; subject: string; message: string };

const field =
  'mt-1.5 w-full rounded-lg border border-on-accent/30 bg-on-accent/10 px-4 py-3 text-on-accent placeholder:text-on-accent/65 transition-colors duration-200 focus:border-on-accent focus:bg-on-accent/15 focus:outline-none';

export default function ContactForm() {
  const [draft, setDraft] = useState<Draft | null>(null);
  // Ce que le visiteur a tapé, pour le retrouver s'il revient modifier son message
  const [values, setValues] = useState<Values>({ name: '', subject: '', message: '' });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const rawSubject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    setValues({ name, subject: rawSubject, message });
    const subject = rawSubject || `Message de ${name} depuis le portfolio`;
    const body = `${message}\n\n${name}`;
    setDraft({ subject, body });
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (draft) {
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${person.email}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
    return (
      <div role="status" className="rounded-2xl border border-on-accent/30 bg-on-accent/10 p-7">
        <p className="text-[1.3rem] font-semibold">Votre messagerie s’ouvre</p>
        <p className="mt-2 opacity-85">Le message est prêt : il ne reste plus qu’à cliquer sur « Envoyer » dans votre messagerie.</p>
        <p className="mt-4 text-[0.95rem] opacity-85">
          Rien ne s’est ouvert ?{' '}
          <a href={gmail} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">
            Ouvrir le message dans Gmail
          </a>{' '}
          ou écrivez-moi à{' '}
          <a href={`mailto:${person.email}`} className="font-medium underline underline-offset-4">
            {person.email}
          </a>
          .
        </p>
        <button type="button" onClick={() => setDraft(null)} className="mt-5 cursor-pointer font-medium underline underline-offset-4">
          Modifier le message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="contact-form grid gap-4" aria-label="Formulaire de contact">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[0.95rem] font-medium">
          Nom
          <input name="name" required autoComplete="name" placeholder="Votre nom" defaultValue={values.name} className={field} />
        </label>
        <label className="block text-[0.95rem] font-medium">
          Objet
          <input name="subject" placeholder="Proposition de stage" defaultValue={values.subject} className={field} />
        </label>
      </div>
      <label className="block text-[0.95rem] font-medium">
        Message
        <textarea name="message" required rows={5} placeholder="Votre message" defaultValue={values.message} className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center rounded-lg bg-on-accent px-6 py-3 font-medium text-accent transition-transform duration-200 active:scale-[0.98]"
        >
          Envoyer le message
        </button>
        <p className="text-[0.92rem] opacity-75">Votre messagerie s’ouvrira avec le message prêt à envoyer.</p>
      </div>
    </form>
  );
}
