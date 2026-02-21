import './index.css';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import useRemoteConfig from './hooks/useRemoteConfig';

// Custom cursor
import { useEffect } from 'react';

function CursorGlow() {
  useEffect(() => {
    let cursor = document.querySelector('.cursor-glow');
    if (!cursor) {
      cursor = document.createElement('div');
      cursor.className = 'cursor-glow';
      cursor.style.cssText = `
        position: fixed; pointer-events: none; z-index: 99997;
        width: 300px; height: 300px; border-radius: 50%;
        background: radial-gradient(circle, rgba(255,45,120,0.06) 0%, transparent 70%);
        transform: translate(-50%, -50%);
        transition: transform 0.1s ease;
        filter: blur(20px);
      `;
      document.body.appendChild(cursor);
    }

    const move = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return null;
}

export default function App() {
  const { value: projects, loading, error } = useRemoteConfig('list_project');

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Something went wrong.</div>;

  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects projects={projects ?? []} />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
