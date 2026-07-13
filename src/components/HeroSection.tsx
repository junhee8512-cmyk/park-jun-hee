import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Code, Sparkles, Terminal } from "lucide-react";

const roles = ["AI Creator", "Brand Designer", "Creative Director", "Prompt Engineer"];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-[92vh] flex flex-col justify-between items-center px-4 md:px-8 py-10 max-w-6xl mx-auto select-none z-10 overflow-hidden">
      
      {/* Decorative Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[250px] md:w-[350px] h-[250px] md:h-[350px] rounded-full bg-electric-blue/10 blur-[80px] md:blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-[200px] md:w-[300px] h-[200px] md:h-[300px] rounded-full bg-neon-purple/10 blur-[60px] md:blur-[100px] pointer-events-none -z-10 animate-float" />

      {/* Main Split Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full my-auto pt-8 md:pt-16">
        
        {/* Left Side: Dynamic Text Information */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Tagline / Sequential roles */}
          <div className="h-10 flex items-center mb-6 overflow-hidden">
            <span className="text-xs font-mono uppercase tracking-widest text-white/40 mr-3">Focus on</span>
            <div className="relative h-full flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="text-sm md:text-base font-semibold font-mono tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#00f0ff] uppercase shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Main Display Headings (Apple style large text) */}
          <h1 className="text-4xl md:text-6xl lg:text-[70px] font-extrabold font-display leading-[1.1] text-white tracking-tight">
            안녕하세요. <br />
            브랜드의 가치를 <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-soft-cyan font-black">
              AI로 디자인하는
            </span> <br />
            박준희입니다.
          </h1>

          {/* Sub description text */}
          <div className="mt-8 space-y-2 max-w-xl text-white/55 font-sans font-light text-base md:text-lg leading-relaxed border-l-2 border-white/10 pl-5">
            <p className="hover:text-white transition-colors duration-300">
              저는 단순히 아름다운 이미지를 만드는 사람이 아닙니다.
            </p>
            <p className="hover:text-white transition-colors duration-300">
              고객사의 깊은 숨결과 브랜드를 심장에 완전히 새겨 이해하고,
            </p>
            <p className="hover:text-white transition-colors duration-300">
              몰입감 높은 완벽한 스토리를 설계하며,
            </p>
            <p className="hover:text-white transition-colors duration-300">
              최신의 AI 생성 워크플로우를 융합하여 브랜드가 사람들의 마음 속에 영원히 기여하는 경험을 완성합니다.
            </p>
          </div>
        </div>

        {/* Right Side: Interactive AI Prompter GUI (Framer/Vercel level mock) */}
        <div className="lg:col-span-5 flex justify-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
            className="w-full max-w-[420px] glass-panel rounded-2xl border border-white/10 p-5 md:p-6 shadow-2xl relative group overflow-hidden"
          >
            {/* Gloss shine reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent pointer-events-none" />

            {/* Simulated UI Window Bar */}
            <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10 group-hover:bg-red-500/50 transition-colors duration-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10 group-hover:bg-yellow-500/50 transition-colors duration-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10 group-hover:bg-green-500/50 transition-colors duration-300" />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/30 uppercase tracking-widest">
                <Terminal className="w-3.5 h-3.5 text-neon-blue" />
                <span>Prompt Console</span>
              </div>
            </div>

            {/* Prompt Workspace code block */}
            <div className="space-y-4 text-xs md:text-[13px] font-mono text-white/70 leading-relaxed">
              <div className="p-3 rounded-lg bg-white/2 border border-white/5">
                <span className="text-neon-purple font-medium">system_role:</span> <br />
                <span className="text-white/40">"Translate raw brand essence into memorable visual experience"</span>
              </div>

              <div className="p-3 rounded-lg bg-[#00f0ff]/3 border border-[#00f0ff]/10">
                <span className="text-neon-blue font-medium">user_prompt:</span> <br />
                <span className="text-white/80">
                  "/generate --concept='AI Creator 박준희' --atmosphere='Cinematic Dark' --style='Vercel Minimalism' --quality='Max Premium' --interactive=true"
                </span>
              </div>

              {/* Dynamic typing output preview */}
              <div className="p-3 rounded-lg bg-white/2 border border-white/5 relative overflow-hidden">
                <div className="flex justify-between items-center mb-1 text-[11px] text-white/30 border-b border-white/5 pb-1">
                  <span>AI_Engine: Outputting assets</span>
                  <Sparkles className="w-3 h-3 text-[#ffd200] animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <div className="space-y-1 text-white/60">
                  <div className="flex justify-between">
                    <span>⚡ Brand Strategy Alignment</span>
                    <span className="text-soft-cyan">Active 99%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🎨 Generative AI Visualization</span>
                    <span className="text-soft-cyan">Active 97%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🛸 Cinematic Video Motion</span>
                    <span className="text-soft-cyan">Rendering</span>
                  </div>
                </div>
                <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-t from-[#050505]/95 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Absolute bottom interactive launch button */}
            <div className="mt-5 flex justify-between items-center text-[10px] font-mono text-white/40 border-t border-white/5 pt-4">
              <span>MODEL: GEN-X OMNI</span>
              <span className="text-white/20">EST. 120 FPS</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down Scroll Indicator Animation (Apple style) */}
      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex flex-col items-center gap-1.5 cursor-pointer mt-12 mb-4"
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight * 0.9,
            behavior: "smooth",
          });
        }}
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">Scroll to Explore</span>
        <div className="w-5 h-9 rounded-full border border-white/15 flex justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-[#00f0ff] animate-bounce" />
        </div>
      </motion.div>

    </div>
  );
}
