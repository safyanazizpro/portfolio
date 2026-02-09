import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Loader } from '@react-three/drei';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

// Optional: Custom cursor component
function Cursor() {
  useEffect(() => {
    const cursor = document.querySelector('.custom-cursor');
    const onMouseMove = (e) => {
      if (cursor) cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div
      className="custom-cursor fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-500/50 pointer-events-none z-100 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 hidden md:block mix-blend-difference"
    />
  )
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <main className="bg-charcoal min-h-screen text-white w-full overflow-x-hidden selection:bg-cyan-500/30 relative">
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />

      <footer className="py-24 text-center text-gray-500 text-sm relative z-10 bg-[#050505]">
        <p>© {new Date().getFullYear()} Dev Portfolio. Crafted with precision.</p>
      </footer>
      <Loader
        dataInterpolation={(p) => `Loading ${p.toFixed(0)}%`}
        initialState={(active) => active}
        containerStyles={{ background: '#0A0A0A' }}
        innerStyles={{ border: '1px solid #06b6d4', width: '200px' }}
        barStyles={{ background: '#06b6d4', height: '100%' }}
        dataStyles={{ color: '#06b6d4', fontSize: '12px', fontFamily: 'monospace', marginTop: '20px' }}
      />
    </main>
  );
}
