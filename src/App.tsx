import { LazyMotion, MotionConfig } from 'motion/react';
import { startTransition, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './sections/Hero';
import Profile from './sections/Profile';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Hobbies from './sections/Hobbies';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const loadFeatures = () => import('./animations/motion-features').then((r) => r.default);

export default function App() {
  // L'accueil s'affiche tout de suite ; le reste de la page est préparé juste après, par petites étapes,
  // pour que le navigateur reste réactif pendant le chargement
  const [ready, setReady] = useState(false);
  useEffect(() => {
    startTransition(() => setReady(true));
  }, []);
  // Lien direct vers une section (#projets…) : on y descend une fois la page prête
  useEffect(() => {
    if (!ready || !location.hash) return;
    const go = () => document.getElementById(location.hash.slice(1))?.scrollIntoView();
    // Deux passes : les sections hors écran prennent leur vraie hauteur une fois affichées
    go();
    const t = setTimeout(go, 350);
    return () => clearTimeout(t);
  }, [ready]);

  // Après un clic sur un lien interne (menu, compétence…), on recale la position une fois le défilement fini :
  // les sections pas encore affichées n'ont qu'une hauteur estimée tant qu'on ne les a pas vues
  useEffect(() => {
    const onHash = () => {
      const fix = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      let done = false;
      const once = () => {
        if (done) return;
        done = true;
        fix();
      };
      window.addEventListener('scrollend', once, { once: true });
      setTimeout(once, 1200);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    // reducedMotion="user" : animations coupées si le visiteur l'a demandé dans son système
    // LazyMotion + « m » : seules les fonctions d'animation utilisées sont chargées (site plus léger)
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">
      <a href="#profil" className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-lg bg-ink px-4 py-2 text-paper focus-visible:translate-y-0">
        Aller au contenu
      </a>
      <ScrollProgress />
      <Navbar ready={ready} />
      <main>
        <Hero />
        {ready && (
          <>
            <Profile />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Hobbies />
            <Contact />
          </>
        )}
      </main>
      {ready && <Footer />}
    </MotionConfig>
    </LazyMotion>
  );
}
