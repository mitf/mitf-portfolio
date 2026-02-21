import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Code2, Cpu, MapPin, Calendar } from 'lucide-react';

const stats = [
  { value: '8+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Built' },
];

const timeline = [
  { year: '2019', title: 'Midle Developer', company: 'PT. KB Finansia Multi Finance', color: 'cyan' },
  { year: '2017', title: 'Junior Developer', company: 'PT. Masskredit Pacifia Raya', color: 'pink' },
  { year: '2013', title: 'Graduate', company: 'Vocational High School', color: 'cyan' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const fadeUp = (delay = 0) => ({
    initial: { y: 40, opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : {},
    transition: { duration: 0.6, delay, ease: [0.25, 0.4, 0.25, 1] },
  });

  return (
    <section id="about" ref={ref} className="py-32 relative overflow-hidden">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <User size={16} className="text-[#ff2d78]" />
          <span className="font-['Rajdhani'] text-xs tracking-[0.4em] uppercase text-[#8888aa]">
            01 / About Me
          </span>
          <div className="flex-1 divider-cyber" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <div>
            <motion.h2
              {...fadeUp(0.1)}
              className="font-['Orbitron'] font-black text-4xl md:text-5xl mb-6 leading-tight"
            >
              Building the{' '}
              <span className="neon-pink">Future</span>
              <br />
              One{' '}
              <span className="neon-cyan">Line</span> at a Time
            </motion.h2>

            <motion.p {...fadeUp(0.2)} className="text-[#8888aa] leading-relaxed mb-6">
              Android engineer with 8 years deep in fintech, obsessed with the intersection of bulletproof 
              architecture and seamless user experience. I craft mobile applications in Kotlin and Java that make 
              complex financial systems feel effortless — <span className="text-[#ff2d78]"> like magic with a 99.9% uptime SLA</span>.
            </motion.p>

            <motion.p {...fadeUp(0.3)} className="text-[#8888aa] leading-relaxed mb-8">
              From consumer wallets to enterprise platforms, I don't just write code — 
              I engineer trust. Whether I'm optimizing a payment flow, collaborating across cross-functional teams, 
              or diving into clean architecture patterns at midnight, I build things that scale, perform, and feel right.
              Fintech is unforgiving. I like it that way.
            </motion.p>

            <motion.div {...fadeUp(0.35)} className="flex flex-col gap-3 mb-8">
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={14} className="text-[#ff2d78]" />
                <span className="text-[#8888aa]">Bandung / Remote</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar size={14} className="text-[#00f5ff]" />
                <span className="text-[#8888aa]">Available from February 2026</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Code2 size={14} className="text-[#ff2d78]" />
                <span className="text-[#8888aa]">Kotlin · Java · Flutter · Firebase · Jetpack</span>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div {...fadeUp(0.4)} className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="card-cyber corner-accent p-4">
                  <div className="font-['Orbitron'] text-2xl font-black neon-pink mb-1">
                    {value}
                  </div>
                  <div className="font-['Rajdhani'] text-xs tracking-widest text-[#8888aa] uppercase">
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Timeline + Avatar placeholder */}
          <div>
            {/* Avatar */}
            <motion.div
              {...fadeUp(0.2)}
              className="card-cyber corner-accent p-1 mb-10 mx-auto"
              style={{ maxWidth: 280 }}
            >
              <div
                className="w-full aspect-square bg-[#13131f] flex items-center justify-center relative overflow-hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #0f0f1e 0%, #13131f 50%, #0a0a0f 100%)',
                }}
              >
                {/* Placeholder avatar */}
                <div className="relative">
                  <Cpu size={80} className="text-[#ff2d78] opacity-30" />
                  <div
                    className="absolute inset-0 flex items-center justify-center font-['Orbitron'] text-3xl font-black text-[#ff2d78]"
                    style={{ textShadow: '0 0 20px #ff2d78' }}
                  >
                    MITF
                  </div>
                </div>
                {/* Scan line effect on avatar */}
                <motion.div
                  className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent opacity-60"
                  animate={{ top: ['0%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#0a0a0f] to-transparent">
                  <p className="font-['Orbitron'] text-xs tracking-widest text-center text-[#ff2d78]">
                    Muhamad Imam Taufik Febriyana
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div {...fadeUp(0.3)}>
              <p
                className="font-['Rajdhani'] text-xs tracking-[0.3em] uppercase text-[#44445a] mb-6 flex items-center gap-2"
              >
                <span className="w-4 h-px bg-[#ff2d78]" />
                Career Timeline
              </p>
              <div className="relative pl-6 border-l border-[#1a1a2e]">
                {timeline.map(({ year, title, company, color }, i) => (
                  <motion.div
                    key={year}
                    initial={{ x: -20, opacity: 0 }}
                    animate={inView ? { x: 0, opacity: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="relative mb-8 last:mb-0"
                  >
                    <div
                      className={`absolute -left-[25px] w-3 h-3 rounded-full border-2 ${
                        color === 'pink'
                          ? 'border-[#ff2d78] bg-[#ff2d7820] shadow-[0_0_10px_#ff2d78]'
                          : 'border-[#00f5ff] bg-[#00f5ff20] shadow-[0_0_10px_#00f5ff]'
                      }`}
                    />
                    <div
                      className={`font-['Orbitron'] text-xs mb-1 ${
                        color === 'pink' ? 'text-[#ff2d78]' : 'text-[#00f5ff]'
                      }`}
                    >
                      {year}
                    </div>
                    <div className="font-['Rajdhani'] font-bold text-[#e8e8ff] text-lg leading-none">
                      {title}
                    </div>
                    <div className="font-['Rajdhani'] text-sm text-[#8888aa]">
                      @ {company}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
