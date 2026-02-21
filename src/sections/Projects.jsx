import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, Layers, Star, Code2, Smartphone } from 'lucide-react';

const ICON_MAP = {
  ExternalLink, 
  Github, 
  Layers, 
  Star, 
  Code2, 
  Smartphone
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const { title, description, tags, type, icon, color, stars, status } = project;
  const Icon = ICON_MAP[icon] ?? Smartphone;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card-cyber corner-accent p-6 flex flex-col h-full cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-10 h-10 flex items-center justify-center border ${
            color === 'pink'
              ? 'border-[#ff2d7840] text-[#ff2d78] bg-[#ff2d7810]'
              : 'border-[#00f5ff40] text-[#00f5ff] bg-[#00f5ff10]'
          }`}
          style={{
            boxShadow: hovered
              ? color === 'pink'
                ? '0 0 16px #ff2d7860'
                : '0 0 16px #00f5ff60'
              : 'none',
            transition: 'box-shadow 0.3s',
          }}
        >
          <Icon size={18} />
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`tag-cyber${color === 'cyan' ? '-cyan' : ''} text-[10px] py-0.5 px-2`}
          >
            {status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex items-center gap-2 mb-1">
        <span className="font-['Rajdhani'] text-[10px] tracking-widest text-[#44445a] uppercase">
          {type}
        </span>
      </div>

      <h3 className="font-['Orbitron'] font-bold text-lg text-[#e8e8ff] mb-3 leading-tight">
        {title}
      </h3>

      <p className="text-[#8888aa] text-sm leading-relaxed mb-4 flex-1">
        {description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-['Rajdhani'] text-xs px-2 py-0.5 border border-[#1a1a2e] text-[#44445a] tracking-wider"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-[#1a1a2e]">
        <div className="flex items-center gap-1 text-[#44445a] text-xs font-['Share_Tech_Mono']">
          <Star size={11} />
          <span>{stars}</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#"
            className={`transition-colors ${
              color === 'pink'
                ? 'text-[#44445a] hover:text-[#ff2d78]'
                : 'text-[#44445a] hover:text-[#00f5ff]'
            }`}
          >
            <Github size={15} />
          </a>
          <a
            href="#"
            className={`transition-colors ${
              color === 'pink'
                ? 'text-[#44445a] hover:text-[#ff2d78]'
                : 'text-[#44445a] hover:text-[#00f5ff]'
            }`}
          >
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ projects }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" ref={ref} className="py-32 relative overflow-hidden">
      <div className="glow-orb-pink w-[600px] h-[600px] opacity-40 -right-40 top-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          className="flex items-center gap-4 mb-6"
        >
          <Layers size={16} className="text-[#ff2d78]" />
          <span className="font-['Rajdhani'] text-xs tracking-[0.4em] uppercase text-[#8888aa]">
            03 / Projects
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
            Featured{' '}
            <span className="neon-pink">Work</span>
          </h2>
          <p className="text-[#8888aa] max-w-xl">
            A selection of projects that push boundaries — from mobile apps.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-12"
        >
          <a href="https://github.com/mitf" className="btn-cyber-outline btn-cyber">
            <Github size={14} />
            <span>View All on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
