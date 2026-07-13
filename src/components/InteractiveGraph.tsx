import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StrengthItem } from "../types";
import { Award, Zap, Cpu, Sparkles, MessageSquare, Flame } from "lucide-react";

const strengthsData: StrengthItem[] = [
  { name: "Brand Strategy", value: 98, color: "var(--color-electric-blue)" },
  { name: "AI Design", value: 97, color: "var(--color-neon-purple)" },
  { name: "Prompt Engineering", value: 96, color: "var(--color-soft-cyan)" },
  { name: "Creative Thinking", value: 98, color: "var(--color-neon-blue)" },
  { name: "Storytelling", value: 97, color: "var(--color-gradient-purple)" },
  { name: "Branding", value: 99, color: "var(--color-soft-cyan)" },
];

const strengthDescriptions: Record<string, { title: string; desc: string; icon: any; details: string[] }> = {
  "Brand Strategy": {
    title: "브랜드 전략 설계",
    desc: "데이터와 브랜드의 본질적 가치를 조합하여, 장기적이며 혁신적인 시장 생존 로드맵을 구축합니다.",
    icon: Award,
    details: ["시장 포지셔닝 분석", "브랜드 코어 가치 도출", "AI 생태계 통합 로드맵 수립"],
  },
  "AI Design": {
    title: "AI 디자인 및 시각화",
    desc: "생성형 AI 툴체인을 극대화하여 인간 디자이너의 한계를 넘는 혁신적인 시각 자산을 초고화질로 렌더링합니다.",
    icon: Zap,
    details: ["3D 컨셉 아트 렌더링", "고해상도 비주얼 브랜딩 솔루션", "멀티모달 AI 제작 프로세스"],
  },
  "Prompt Engineering": {
    title: "초정밀 프롬프트 공학",
    desc: "AI 모델의 가중치를 정밀 유도하는 맥락 지향적 프롬프트 프레임워크를 개발하고 자산화합니다.",
    icon: Cpu,
    details: ["결과 일관성 유지 기법", "멀티모달 가이드라인 설계", "커스텀 AI 튜닝 및 매직 프롬프트"],
  },
  "Creative Thinking": {
    title: "창의적 사고와 융합",
    desc: "인간의 예술적 감성과 기술의 무한한 연산력을 융합하여 기성 카테고리에 속하지 않는 독보적 기획을 도출합니다.",
    icon: Sparkles,
    details: ["컨셉추얼 브레인스토밍", "비전형적 크리에이티브 디렉션", "트렌드 리딩 혁신 컨셉"],
  },
  "Storytelling": {
    title: "몰입형 브랜드 스토리텔링",
    desc: "공감을 이끌어내는 시나리오와 연출을 설계하여, 단순한 이미지 배치가 아닌 심금을 울리는 서사를 구축합니다.",
    icon: MessageSquare,
    details: ["시나리오 및 세계관 집필", "숏폼/롱폼 AI 비디오 연출", "감정선 자극 카피라이팅"],
  },
  "Branding": {
    title: "프리미엄 브랜딩 마스터",
    desc: "소비자의 오감과 인지 체계에 기억을 영구 인그레이빙하는 완벽히 통제된 브랜드 유니버스를 제공합니다.",
    icon: Flame,
    details: ["브랜드 아이덴티티 수립", "일관된 터치포인트 설계", "인상적인 브랜드 경험(BX) 디자인"],
  },
};

export default function InteractiveGraph() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [animatedValues, setAnimatedValues] = useState<number[]>(strengthsData.map(() => 10)); // start low for intro animation

  useEffect(() => {
    // Staggered loading animation for radar nodes
    const timer = setTimeout(() => {
      setAnimatedValues(strengthsData.map(d => d.value));
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const totalPoints = strengthsData.length;
  const radius = 120;
  const center = 150;

  // Calculate coordinates for polygon
  const getCoordinates = (index: number, val: number) => {
    const angle = (Math.PI * 2 / totalPoints) * index - Math.PI / 2;
    const x = center + radius * (val / 100) * Math.cos(angle);
    const y = center + radius * (val / 100) * Math.sin(angle);
    return { x, y };
  };

  // Generate web ring layers (background web lines)
  const renderBackgroundRings = () => {
    const ringPercentages = [25, 50, 75, 100];
    return ringPercentages.map((p, i) => {
      const points = Array.from({ length: totalPoints }).map((_, idx) => {
        const { x, y } = getCoordinates(idx, p);
        return `${x},${y}`;
      }).join(" ");

      return (
        <polygon
          key={i}
          points={points}
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
        />
      );
    });
  };

  // Generate diagonal axis lines
  const renderAxisLines = () => {
    return Array.from({ length: totalPoints }).map((_, idx) => {
      const outer = getCoordinates(idx, 100);
      return (
        <line
          key={idx}
          x1={center}
          y1={center}
          x2={outer.x}
          y2={outer.y}
          stroke="rgba(255, 255, 255, 0.07)"
          strokeWidth="1"
        />
      );
    });
  };

  // Generate data polygon coordinates string
  const activePolygonPoints = animatedValues.map((val, idx) => {
    const { x, y } = getCoordinates(idx, val);
    return `${x},${y}`;
  }).join(" ");

  const activeSkill = strengthsData[activeIndex];
  const activeDetail = strengthDescriptions[activeSkill.name];
  const IconComponent = activeDetail.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto py-12 px-4">
      {/* Left Column: Interactive Radar Canvas */}
      <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
        <div className="relative w-[340px] h-[340px] flex items-center justify-center select-none">
          {/* Radial outer rotating glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,114,255,0.06)_0%,transparent_70%)] animate-pulse-slow pointer-events-none" />
          
          <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-[0_0_25px_rgba(0,114,255,0.15)]">
            {/* Background Web */}
            {renderBackgroundRings()}
            {renderAxisLines()}

            {/* Glowing animated active data polygon */}
            <motion.polygon
              points={activePolygonPoints}
              fill="rgba(0, 114, 255, 0.12)"
              stroke="url(#radarGradient)"
              strokeWidth="2.5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            {/* Gradient definition */}
            <defs>
              <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>

            {/* Data nodes */}
            {animatedValues.map((val, idx) => {
              const { x, y } = getCoordinates(idx, val);
              const isCurrent = activeIndex === idx;
              return (
                <g key={idx} className="cursor-pointer" onClick={() => setActiveIndex(idx)} onMouseEnter={() => setActiveIndex(idx)}>
                  {/* Glowing pulse ring */}
                  {isCurrent && (
                    <circle
                      cx={x}
                      cy={y}
                      r="10"
                      fill="none"
                      stroke={strengthsData[idx].color}
                      strokeWidth="1.5"
                      className="animate-ping opacity-60"
                      style={{ transformOrigin: `${x}px ${y}px` }}
                    />
                  )}
                  {/* Core dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isCurrent ? "6" : "4"}
                    fill={isCurrent ? "#ffffff" : strengthsData[idx].color}
                    stroke={isCurrent ? strengthsData[idx].color : "rgba(0,0,0,0.5)"}
                    strokeWidth="1.5"
                    className="transition-all duration-300 hover:scale-150"
                  />
                </g>
              );
            })}

            {/* Text Labels on axes */}
            {strengthsData.map((d, idx) => {
              const outer = getCoordinates(idx, 118);
              // Shift text slightly depending on orientation
              let textAnchor = "middle";
              let dyValue = "0.3em";
              if (outer.x < center - 10) textAnchor = "end";
              else if (outer.x > center + 10) textAnchor = "start";
              
              if (outer.y < center - 10) dyValue = "-0.2em";
              else if (outer.y > center + 10) dyValue = "0.8em";

              const isCurrent = activeIndex === idx;

              return (
                <text
                  key={idx}
                  x={outer.x}
                  y={outer.y}
                  textAnchor={textAnchor}
                  dy={dyValue}
                  fill={isCurrent ? "#ffffff" : "rgba(255, 255, 255, 0.45)"}
                  fontSize="11"
                  fontWeight={isCurrent ? "600" : "400"}
                  className="font-display tracking-tight transition-all duration-300"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  {d.name}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Axis Quick Selector buttons for mobile usability */}
        <div className="flex flex-wrap gap-2 justify-center mt-4 lg:hidden">
          {strengthsData.map((d, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-all duration-300 ${
                activeIndex === idx
                  ? "bg-white/10 text-white border-white/20"
                  : "bg-transparent text-white/50 border-white/5"
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Premium Information Panel (Apple/Linear style) */}
      <div className="lg:col-span-6 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 25, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -25, filter: "blur(8px)" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="glass-panel p-8 rounded-2xl relative overflow-hidden border border-white/10"
          >
            {/* Ambient Background Glow matching the active color */}
            <div 
              className="absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-10 filter blur-[40px] pointer-events-none transition-all duration-500"
              style={{ backgroundColor: activeSkill.color }}
            />
            <div 
              className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full opacity-5 filter blur-[40px] pointer-events-none transition-all duration-500"
              style={{ backgroundColor: activeSkill.color }}
            />

            {/* Header */}
            <div className="flex items-center gap-4 mb-5">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white relative"
                style={{ background: `linear-gradient(135deg, ${activeSkill.color}, rgba(0,0,0,0.6))` }}
              >
                <IconComponent className="w-6 h-6" />
                <div 
                  className="absolute inset-0 rounded-xl blur-md opacity-40 pointer-events-none" 
                  style={{ backgroundColor: activeSkill.color }} 
                />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-white/40 font-mono">Expertise Score</span>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-xl font-bold font-display text-white">{activeSkill.name}</h4>
                  <span 
                    className="text-2xl font-black font-display tracking-tight" 
                    style={{ color: activeSkill.color }}
                  >
                    {activeSkill.value}%
                  </span>
                </div>
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="text-xl font-semibold mb-3 text-white tracking-tight">{activeDetail.title}</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-6 font-sans font-light">
              {activeDetail.desc}
            </p>

            {/* Feature lists */}
            <div>
              <span className="text-xs uppercase tracking-widest text-white/40 font-mono block mb-3">Core capabilities</span>
              <div className="space-y-2.5">
                {activeDetail.details.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span 
                      className="w-1.5 h-1.5 rounded-full" 
                      style={{ backgroundColor: activeSkill.color }} 
                    />
                    <span className="text-white/80 text-sm font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Progress Bar */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-white/40 font-mono">Competency Rating</span>
                <span className="text-xs text-white/80 font-mono">{activeSkill.value} / 100</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full rounded-full"
                  style={{ backgroundColor: activeSkill.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${activeSkill.value}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
