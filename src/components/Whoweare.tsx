import { motion } from "motion/react";

export default function Whoweare() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start py-12 md:py-24 px-4 max-w-6xl mx-auto">
      {/* Left Column: Massive Statement Display */}
      <div className="lg:col-span-5 flex flex-col justify-start">
        <motion.div
          initial={{ opacity: 0, x: -50, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Subtle background block letter */}
          <span className="absolute -top-16 -left-6 font-black text-9xl text-white/[0.01] pointer-events-none select-none font-display">
            01
          </span>
          <h2 className="text-6xl md:text-8xl font-extrabold font-display tracking-tight leading-none text-white select-none">
            WHO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-soft-cyan">
              AM I
            </span>
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-neon-blue to-neon-purple mt-6 md:mt-8" />
        </motion.div>
      </div>

      {/* Right Column: Premium Philosophical Text */}
      <div className="lg:col-span-7 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col gap-8 md:gap-12"
        >
          {/* Huge subtitle */}
          <h3 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
            WHY BRAND?
          </h3>

          {/* Main Philosophical Prose - styled with beautiful spacing and rhythm */}
          <div className="space-y-6 text-xl md:text-2xl leading-relaxed text-white/90 font-sans font-light">
            <p className="border-l-2 border-neon-blue pl-4">
              좋은 브랜드는 <br />
              <span className="font-semibold text-white">예쁜 로고에서 시작되지 않습니다.</span>
            </p>
            <p className="border-l-2 border-neon-purple pl-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-soft-cyan font-bold">
                사람들의 기억에서 시작됩니다.
              </span>
            </p>
            <p className="text-white/75 font-light">
              브랜드의 본질적 철학을 가슴 깊이 이해하고, <br />
              숨겨진 가치를 치밀하게 발견하며,
            </p>
            <p className="text-white/75 font-light">
              마침내 <span className="font-medium text-white underline decoration-soft-cyan/30 underline-offset-4">AI라는 최첨단의 도구를 활용하여</span> <br />
              그 고결한 가치를 시각적으로 완전하게 표현합니다.
            </p>
          </div>

          {/* Ambient Quote footer */}
          <div className="pt-6 border-t border-white/5 flex gap-4 items-center">
            <span className="font-mono text-xs text-white/30 tracking-widest">BX PHILOSOPHY</span>
            <div className="h-[1px] flex-1 bg-white/5" />
            <span className="font-mono text-xs text-[#00f0ff] uppercase tracking-widest">Vision-driven AI</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
