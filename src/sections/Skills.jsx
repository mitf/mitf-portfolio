import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu } from 'lucide-react';

const skillCategories = [
  {
    category: 'Mobile - Kotlin',
    color: 'cyan',
    skills: [
      { name: 'Jetpack Compose', level: 82 },
      { name: 'Koin', level: 80 },
      { name: 'Kotlin', level: 82 },
      { name: 'Jetpack Compose Multi Platform', level: 65 },
      { name: 'Firebase', level: 80 },
    ],
  },
  {
    category: 'Mobile - Flutter',
    color: 'cyan',
    skills: [
      { name: 'Flutter', level: 80 },
      { name: 'Bloc', level: 70 },
      { name: 'Provider', level: 70 },
      { name: 'Firebase', level: 80 },
    ],
  },
  {
    category: 'Mobile - React Native',
    color: 'cyan',
    skills: [
      { name: 'React Native', level: 30 },
      { name: 'Expo', level: 20 },
      { name: 'Firebase', level: 80 },
    ],
  },
];

const techStack = [
  'Java', 'Kotlin', 'Compose', 'Jetpack Library', 'Firebase', 'SQLLite', 'KOIN', 'Google Maps', 'MLkit',
];

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="font-['Rajdhani'] text-sm font-medium text-[#e8e8ff]">{name}</span>
        <span
          className={`font-['Orbitron'] text-xs ${
            color === 'pink' ? 'text-[#ff2d78]' : 'text-[#00f5ff]'
          }`}
        >
          {level}%
        </span>
      </div>
      <div className="progress-cyber">
        <motion.div
          className="progress-cyber-fill"
          style={{
            background:
              color === 'pink'
                ? 'linear-gradient(90deg, #ff2d78, #bd00ff)'
                : 'linear-gradient(90deg, #00f5ff, #0080ff)',
            boxShadow:
              color === 'pink'
                ? '0 0 10px #ff2d78'
                : '0 0 10px #00f5ff',
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.25, 0.4, 0.25, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" ref={ref} className="py-32 relative overflow-hidden">
      <div className="glow-orb-cyan w-[500px] h-[500px] opacity-30 -left-40 top-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          className="flex items-center gap-4 mb-6"
        >
          <Cpu size={16} className="text-[#ff2d78]" />
          <span className="font-['Rajdhani'] text-xs tracking-[0.4em] uppercase text-[#8888aa]">
            04 / Skills
          </span>
          <div className="flex-1 divider-cyber" />
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="font-['Orbitron'] font-black text-4xl md:text-5xl mb-4">
            Tech{' '}
            <span className="neon-cyan">Arsenal</span>
          </h2>
          <p className="text-[#8888aa] max-w-xl">
            Tools and technologies I use to build fast, scalable, and beautiful software.
          </p>
        </motion.div>

        {/* Skill Bars Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map(({ category, color, skills }, ci) => (
            <motion.div
              key={category}
              initial={{ y: 40, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.15 + ci * 0.1 }}
              className="card-cyber corner-accent p-6"
            >
              <h3
                className={`font-['Orbitron'] text-sm font-bold tracking-widest mb-6 uppercase ${
                  color === 'pink' ? 'neon-pink' : 'neon-cyan'
                }`}
              >
                {category}
              </h3>
              {skills.map(({ name, level }, i) => (
                <SkillBar
                  key={name}
                  name={name}
                  level={level}
                  color={color}
                  delay={0.3 + i * 0.1}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="font-['Rajdhani'] text-xs tracking-[0.3em] uppercase text-[#44445a] text-center mb-6">
            Also working with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.04 }}
                className={`tag-cyber${i % 2 === 0 ? '' : '-cyan'} text-xs cursor-default hover:scale-105 transition-transform`}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
