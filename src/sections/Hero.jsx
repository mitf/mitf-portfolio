import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Twitter, Download } from 'lucide-react';

const TYPING_STRINGS = [
  'Android Developer'
];

function TypeWriter({ strings }) {
  const [text, setText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    const current = strings[stringIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.substring(0, text.length + 1));
        if (text.length === current.length) {
          setSpeed(2000);
          setIsDeleting(true);
        } else {
          setSpeed(80);
        }
      } else {
        setText(current.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setStringIndex((prev) => (prev + 1) % strings.length);
          setSpeed(300);
        } else {
          setSpeed(40);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, stringIndex, strings, speed]);

  return <span className="neon-cyan typing-cursor">{text}</span>;
}

function FloatingParticles() {
  const particles = Array.from({ length: 30 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-px ${i % 2 === 0 ? 'bg-[#ff2d78]' : 'bg-[#00f5ff]'}`}
          style={{
            left: `${Math.random() * 100}%`,
            height: `${Math.random() * 60 + 20}px`,
            opacity: Math.random() * 0.5 + 0.1,
          }}
          animate={{
            y: ['-100vh', '100vh'],
            opacity: [0, Math.random() * 0.5 + 0.1, 0],
          }}
          transition={{
            duration: Math.random() * 8 + 6,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const canvasRef = useRef(null);

  // Grid animation on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width / 40);
      const rows = Math.ceil(canvas.height / 40);

      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          const wave = Math.sin(x * 0.3 + t) * Math.cos(y * 0.3 + t);
          const alpha = (wave + 1) / 2 * 0.06;
          ctx.fillStyle = `rgba(0, 245, 255, ${alpha})`;
          ctx.fillRect(x * 40, y * 40, 1, 1);
        }
      }
      t += 0.02;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item = {
    hidden: { y: 40, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Canvas grid */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ambient glows */}
      <div className="glow-orb-pink w-[500px] h-[500px] -top-20 -right-20" />
      <div className="glow-orb-cyan w-[400px] h-[400px] -bottom-20 -left-20" />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Status badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <div className="flex items-center gap-2 tag-cyber-cyan text-xs">
            <span className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse" />
            AVAILABLE FOR WORK
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.div variants={item}>
          <p
            className="font-['Rajdhani'] text-sm tracking-[0.4em] uppercase text-[#8888aa] mb-4"
          >
            {'<'} Welcome to my digital space {'>'}
          </p>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-['Orbitron'] font-black leading-none mb-2"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}
        >
          <span className="glitch neon-pink" data-text="MUHAMAD IMAM">MUHAMAD IMAM</span>
        </motion.h1>

        <motion.h1
          variants={item}
          className="font-['Orbitron'] font-black leading-none mb-8"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}
        >
          <span className="text-[#e8e8ff]">TAUFIK F</span>
          <span className="neon-cyan">_</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="font-['Share_Tech_Mono'] text-lg md:text-2xl mb-12 text-[#8888aa]"
        >
          <span className="text-[#44445a]">// </span>
          <TypeWriter strings={TYPING_STRINGS} />
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            className="btn-cyber"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>View Projects</span>
          </button>
          <button 
            className="btn-cyber btn-cyber-outline"
            onClick={() => window.open('https://drive.google.com/file/d/1tKmJUrTEzWHyng-n8VbxpsJ9oWO8pteI/view?usp=sharing', '_blank', 'noopener,noreferrer')}
          >
            <Download size={14} />
            <span>Download CV</span>
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="flex items-center justify-center gap-6">
          {[
            { Icon: Github, href: 'https://github.com/mitf', label: 'GitHub' },
            { Icon: Linkedin, href: 'https://www.linkedin.com/in/muhamad-imam-taufik-febriyana-652769170/', label: 'LinkedIn' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-10 h-10 border border-[#1a1a2e] flex items-center justify-center text-[#8888aa] hover:text-[#ff2d78] hover:border-[#ff2d7860] transition-all hover:shadow-[0_0_12px_#ff2d7860]"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#ff2d78] flex flex-col items-center gap-1"
      >
        <span className="font-['Rajdhani'] text-xs tracking-[0.3em] text-[#44445a]">SCROLL</span>
        <ChevronDown size={18} />
      </motion.button>
    </section>
  );
}
