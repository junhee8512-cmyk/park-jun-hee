import { motion } from "motion/react";
import { Mail, Github, Compass, MessageCircle, ArrowUp, ArrowRight } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { name: "Email", icon: Mail, href: "mailto:junhee8512@gmail.com", label: "junhee8512@gmail.com", color: "#6366f1" },
    { name: "GitHub", icon: Github, href: "https://github.com", label: "Github Profile", color: "#ffffff" },
    { name: "Instagram", icon: Compass, href: "https://instagram.com", label: "@junhee.creative", color: "#8b5cf6" },
    { name: "KakaoTalk", icon: MessageCircle, href: "https://kakao.com", label: "Open Chat", color: "#22d3ee" },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-[#050505] pt-20 pb-12 px-4 md:px-8 overflow-hidden">
      {/* Background ambient radial blue glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full bg-electric-blue/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-16">
        
        {/* Main large thank copy (Apple key style) */}
        <div className="space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black font-display tracking-tight text-white"
          >
            감사합니다.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-white/40 font-mono tracking-widest text-sm uppercase"
          >
            Let's Create Something Amazing.
          </motion.p>
        </div>

        {/* Roles details block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl py-8 border-y border-white/5"
        >
          {[
            { title: "AI Creator", desc: "시각적 혁신 추구" },
            { title: "Brand Designer", desc: "고유 철학 디자인" },
            { title: "Creative Director", desc: "통합 경험 조율" },
            { title: "Prompt Engineer", desc: "초정밀 맥락 가공" }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left gap-1 p-4 rounded-xl hover:bg-white/2 transition-colors duration-300">
              <span className="text-white font-semibold text-sm tracking-tight">{item.title}</span>
              <span className="text-white/30 text-xs font-light">{item.desc}</span>
            </div>
          ))}
        </motion.div>

        {/* Interactive Social Media / Email Buttons */}
        <div className="flex flex-wrap justify-center gap-4 w-full max-w-2xl">
          {socialLinks.map((link, idx) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/2 hover:bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300 group select-none interactive-hover"
              >
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300"
                  style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
                >
                  <Icon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors duration-300" style={{ color: link.color }} />
                </div>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider">{link.name}</span>
                  <span className="text-xs text-white/70 group-hover:text-white transition-colors duration-300 font-sans font-light">
                    {link.label}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-300" />
              </motion.a>
            );
          })}
        </div>

        {/* Brand Copyright and scroll back button */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full pt-8 border-t border-white/3 text-white/30 text-xs font-mono gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span>© {new Date().getFullYear()} AI CREATOR PARK JUNHEE. ALL RIGHTS RESERVED.</span>
            <span>BUILT WITH PRECISION AT 120 FPS INTERACTION.</span>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/3 hover:bg-white/10 border border-white/5 text-white/40 hover:text-white transition-all duration-300 group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>

      </div>
    </footer>
  );
}
