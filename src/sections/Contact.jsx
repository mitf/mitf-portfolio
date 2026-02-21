import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Send, Github, Linkedin, Twitter, MessageSquare, Check, Loader } from 'lucide-react';

const socials = [
  { Icon: Github, label: 'GitHub', value: '@mitf', href: 'https://github.com/mitf' },
  { Icon: Linkedin, label: 'LinkedIn', value: '/in/muhamad-imam-taufik-febriyana-652769170', href: 'https://www.linkedin.com/in/muhamad-imam-taufik-febriyana-652769170/' },
  { Icon: Mail, label: 'Email', value: 'muhamad.i.taufik.f@gmail.com', href: 'mailto:muhamad.i.taufik.f@gmail.com' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('done'), 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-32 relative overflow-hidden">
      <div className="glow-orb-pink w-[500px] h-[500px] opacity-30 left-1/2 -translate-x-1/2 top-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          className="flex items-center gap-4 mb-6"
        >
          <MessageSquare size={16} className="text-[#ff2d78]" />
          <span className="font-['Rajdhani'] text-xs tracking-[0.4em] uppercase text-[#8888aa]">
            05 / Contact
          </span>
          <div className="flex-1 divider-cyber" />
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.1 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Orbitron'] font-black text-4xl md:text-5xl mb-4">
            Let's <span className="neon-pink">Connect</span>
          </h2>
          <p className="text-[#8888aa] max-w-xl mx-auto">
            Have a project in mind or just want to talk tech?
            Drop me a message — I respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 card-cyber corner-accent p-8"
          >
            {status === 'done' ? (
              <div className="flex flex-col items-center justify-center h-64 gap-4">
                <div className="w-16 h-16 rounded-full border-2 border-[#00f5ff] flex items-center justify-center">
                  <Check size={28} className="text-[#00f5ff]" />
                </div>
                <p className="font-['Orbitron'] text-[#00f5ff] tracking-wider">MESSAGE SENT</p>
                <p className="text-[#8888aa] text-sm text-center">
                  Transmission received. I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <p className="font-['Share_Tech_Mono'] text-xs text-[#44445a] mb-6">
                  {'> '}<span className="text-[#ff2d78]">INIT</span> secure_channel --encrypt
                </p>

                {['name', 'email'].map((field) => (
                  <div key={field}>
                    <label className="font-['Rajdhani'] text-xs tracking-widest uppercase text-[#8888aa] block mb-2">
                      {field === 'name' ? 'Your Name' : 'Your Email'}
                    </label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      required
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      placeholder={field === 'name' ? 'Muhamad Imam Taufik Febriyana' : 'muhamad.i.taufik.f@gmail.com'}
                      className="w-full bg-[#0a0a0f] border border-[#1a1a2e] text-[#e8e8ff] font-['Share_Tech_Mono'] text-sm px-4 py-3 outline-none focus:border-[#ff2d7860] transition-colors placeholder:text-[#2a2a3a]"
                      style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}
                    />
                  </div>
                ))}

                <div>
                  <label className="font-['Rajdhani'] text-xs tracking-widest uppercase text-[#8888aa] block mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    className="w-full bg-[#0a0a0f] border border-[#1a1a2e] text-[#e8e8ff] font-['Share_Tech_Mono'] text-sm px-4 py-3 outline-none focus:border-[#ff2d7860] transition-colors placeholder:text-[#2a2a3a] resize-none"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-cyber w-full justify-center"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader size={14} className="animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <p className="font-['Orbitron'] text-sm font-bold text-[#e8e8ff] tracking-wider mb-2">
              Find me on
            </p>
            {socials.map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="card-cyber p-4 flex items-center gap-4 hover:border-[#ff2d7840] transition-all group"
              >
                <div className="w-10 h-10 border border-[#ff2d7840] flex items-center justify-center text-[#ff2d78] group-hover:shadow-[0_0_12px_#ff2d7860] transition-shadow">
                  <Icon size={16} />
                </div>
                <div>
                  <div className="font-['Rajdhani'] text-xs tracking-widest uppercase text-[#44445a]">
                    {label}
                  </div>
                  <div className="font-['Share_Tech_Mono'] text-sm text-[#e8e8ff] group-hover:text-[#ff2d78] transition-colors">
                    {value}
                  </div>
                </div>
              </a>
            ))}

            {/* Availability badge */}
            <div className="card-cyber p-5 mt-4 border-[#00f5ff40]" style={{ boxShadow: '0 0 20px #00f5ff10' }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse" />
                <span className="font-['Orbitron'] text-xs text-[#00f5ff] tracking-widest">
                  ONLINE
                </span>
              </div>
              <p className="font-['Rajdhani'] text-sm text-[#8888aa]">
                Currently available for freelance projects and full-time opportunities.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 mt-24">
        <div className="divider-cyber mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-['Share_Tech_Mono'] text-xs text-[#44445a]">
            © 2026 Muhamad Imam Taufik Febriyana — Built with React + Vite
          </span>
          <span className="font-['Share_Tech_Mono'] text-xs text-[#44445a]">
            <span className="text-[#ff2d78]">{'</'}</span>
            portfolio
            <span className="text-[#ff2d78]">{'>'}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
