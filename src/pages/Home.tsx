import { useEffect } from 'react';
import { Qarnas } from '../components/Qarnas';
import { About } from '../components/home/About';
import { Experience } from '../components/home/Experience';
import { Hero } from '../components/home/Hero';
import { Skills } from '../components/home/Skills';
import { Work } from '../components/home/Work';
import { ScrollTrigger } from '../lib/motion';
import './home.css';

export function Home() {
  // Text heights change when Archivo arrives, so measure the scroll positions again.
  useEffect(() => {
    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });
    return () => { mounted = false; };
  }, []);

  return (
    <>
      <Hero />
      <Qarnas />
      <Work />
      <Skills />
      <Experience />
      <About />
    </>
  );
}
