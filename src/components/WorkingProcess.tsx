import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ProcessStep } from "../types";
import { Eye, Search, Layers, PenTool, Cpu, Play, Globe } from "lucide-react";

const processSteps: ProcessStep[] = [
  {
    id: 1,
    phase: "01",
    title: "Discover",
    description: "브랜드의 코어 유니버스를 발굴합니다.",
    subSteps: ["클라이언트 인터뷰", "브랜드 페르소나 정의", "핵심 문제 도출"],
  },
  {
    id: 2,
    phase: "02",
    title: "Research",
    description: "인간의 감성과 AI 데이터를 융합합니다.",
    subSteps: ["AI 마켓 리서치", "무드 보드 큐레이션", "경쟁사 비주얼 분석"],
  },
  {
    id: 3,
    phase: "03",
    title: "Strategy",
    description: "시장에서 승리하는 철학을 설계합니다.",
    subSteps: ["비주얼 가치관 정립", "스토리 라인 마스터플랜", "포지셔닝 맵 빌드"],
  },
  {
    id: 4,
    phase: "04",
    title: "Design",
    description: "기억에 새겨질 형태를 정교히 설계합니다.",
    subSteps: ["시그니처 로고 스케치", "그리드 시스템 확립", "타이포그래피 에셋 정의"],
  },
  {
    id: 5,
    phase: "05",
    title: "AI Creation",
    description: "초고정밀 AI 기법으로 비주얼을 확장합니다.",
    subSteps: ["초정밀 프롬프트 튜닝", "3D 렌더스페이스 셋업", "에셋 무한 제너레이션"],
  },
  {
    id: 6,
    phase: "06",
    title: "Motion",
    description: "정적인 에셋에 AI의 생명을 불어넣습니다.",
    subSteps: ["시네마틱 AI 비디오 연출", "초당 프레임 업스케일", "사운드 트랙 동기화"],
  },
  {
    id: 7,
    phase: "07",
    title: "Brand Experience",
    description: "고객의 기억에 지워지지 않는 낙인을 새깁니다.",
    subSteps: ["디지털 플랫폼 배치", "인터랙티브 웹 구현", "브랜드 스타일 가이드 배포"],
  },
];

const icons = [Eye, Search, Layers, PenTool, Cpu, Play, Globe];

export default function WorkingProcess() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Scroll tracking for the line animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Smooth out the progress value with a spring
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Multi-colored path glow
  const strokeColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["#22d3ee", "#8b5cf6", "#06b6d4"]
  );

  return (
    <div ref={containerRef} className="relative max-w-4xl mx-auto py-16 px-4">
      {/* Central continuous line */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/5 pointer-events-none rounded-full overflow-hidden">
        <motion.div
          className="w-full h-full origin-top"
          style={{
            scaleY,
            background: "linear-gradient(to bottom, #22d3ee, #8b5cf6, #06b6d4)",
          }}
        />
      </div>

      {/* Moving Scroll Tracker Light Indicator */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-0 pointer-events-none">
        <motion.div
          className="absolute left-[-4px] w-2.5 h-12 rounded-full bg-gradient-to-b from-neon-blue to-neon-purple blur-[3px]"
          style={{
            top: useTransform(scaleY, [0, 1], ["0%", "100%"]),
            transform: "translateY(-50%)",
          }}
        />
      </div>

      {/* Steps List */}
      <div className="space-y-12 md:space-y-24 relative">
        {processSteps.map((step, idx) => {
          const Icon = icons[idx];
          const isEven = idx % 2 === 0;

          return (
            <div
              key={step.id}
              className={`flex flex-col md:flex-row items-start md:items-center ${
                isEven ? "md:flex-row-reverse" : ""
              } relative`}
            >
              {/* Outer circle Node with Glow */}
              <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center z-10">
                <motion.div
                  className="w-10 h-10 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center text-white"
                  whileInView={{
                    borderColor: ["rgba(255,255,255,0.1)", "rgba(0,240,255,0.8)", "rgba(255,255,255,0.1)"],
                    scale: [1, 1.15, 1],
                  }}
                  viewport={{ once: false, margin: "-10%" }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Icon className="w-4 h-4 text-white/80" />
                </motion.div>
              </div>

              {/* Step Card Content */}
              <div className="w-full md:w-[45%] pl-16 md:pl-0">
                <motion.div
                  className={`glass-panel p-6 md:p-8 rounded-2xl border border-white/5 hover:border-white/15 transition-all duration-300 relative group overflow-hidden ${
                    isEven ? "md:text-right" : "md:text-left"
                  }`}
                  initial={{ opacity: 0, y: 40, filter: "blur(5px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                >
                  {/* Phase overlay */}
                  <span className={`absolute -top-4 font-black font-display text-8xl text-white/3 pointer-events-none tracking-tighter ${
                    isEven ? "-left-4" : "-right-4"
                  }`}>
                    {step.phase}
                  </span>

                  {/* Header */}
                  <div className={`flex items-center gap-3 mb-3 ${
                    isEven ? "md:justify-end" : "justify-start"
                  }`}>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-white/50 border border-white/10">
                      Phase {step.phase}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-display text-white mb-2 tracking-tight group-hover:text-neon-blue transition-colors duration-300">
                    {step.title}
                  </h3>

                  <p className="text-white/60 text-sm font-sans font-light leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Substeps list */}
                  <div className={`flex flex-wrap gap-1.5 ${
                    isEven ? "md:justify-end" : "justify-start"
                  }`}>
                    {step.subSteps.map((sub, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/3 text-white/40 font-sans border border-white/5 hover:border-white/10 hover:text-white/70 transition-all duration-300"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>

                  {/* Highlight bar inside card */}
                  <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-neon-blue/30 transition-all duration-500" />
                </motion.div>
              </div>

              {/* Spacer on desktop */}
              <div className="hidden md:block w-[10%]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
