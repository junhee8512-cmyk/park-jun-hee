import { motion } from "motion/react";
import { WhatIDoItem } from "../types";
import { Layers, PenTool, Video, Cpu, Gamepad2, Film } from "lucide-react";

const whatIDoItems: WhatIDoItem[] = [
  {
    id: 1,
    title: "Brand Identity",
    description: "브랜드의 본질적 철학을 분석하고 정의하여 시각 가이드라인으로 조형화합니다.",
    iconName: "Layers",
    color: "#4f46e5",
    details: ["브랜드 페르소나 설계", "통합 시각 아이덴티티 수립", "스타일 가이드 가이드 제정"],
  },
  {
    id: 2,
    title: "Logo Design",
    description: "심플하지만 시대의 조류를 넘나드는 상징성 있는 로고 디자인을 기획·설계합니다.",
    iconName: "PenTool",
    color: "#a855f7",
    details: ["미니멀 시그니처 엠블럼", "워드마크 및 서체 커스터마이징", "비례 그리드 시스템 최적화"],
  },
  {
    id: 3,
    title: "AI Commercial",
    description: "고화질 AI 렌더러와 시네마틱 카메라 기법을 활용한 트렌디한 광고 비디오를 빌드합니다.",
    iconName: "Video",
    color: "#22d3ee",
    details: ["제품 컨셉 모션 그래픽", "초당 60프레임 업스케일 물리", "시각 스토리 큐레이팅"],
  },
  {
    id: 4,
    title: "Prompt Engineering",
    description: "원하는 결과값을 정확히 유도하기 위한 특화된 AI 프롬프트 아키텍처를 가공합니다.",
    iconName: "Cpu",
    color: "#06b6d4",
    details: ["멀티모달 프롬프트 셋업", "일관성 보존 특수가중치 설계", "커스텀 학습 제어 튜닝"],
  },
  {
    id: 5,
    title: "Character Design",
    description: "브랜드의 개성을 담은 독창적인 3D 캐릭터와 IP 시스템을 입체적 감성으로 설계합니다.",
    iconName: "Gamepad2",
    color: "#8b5cf6",
    details: ["3D 입체 캐릭터 모델링", "가상 IP 브랜드 세계관 연출", "페르소나 연계 스토리 기획"],
  },
  {
    id: 6,
    title: "YouTube Content",
    description: "서사 기반 AI 생성 소스를 결합해 강력한 몰입감을 전하는 독자적 미디어 에셋을 발행합니다.",
    iconName: "Film",
    color: "#6366f1",
    details: ["AI 극사실주의 시나리오 제작", "오디오 시퀀싱 합성", "미장센 및 이펙터 디자인"],
  },
];

const iconMap: Record<string, any> = {
  Layers,
  PenTool,
  Video,
  Cpu,
  Gamepad2,
  Film,
};

export default function WhatIDo() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#00f0ff] font-mono block mb-2">Capabilities</span>
          <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
            내가 하는 일
          </h2>
        </div>
        <p className="text-white/55 text-sm md:text-base font-light font-sans max-w-md leading-relaxed">
          단순히 예쁜 비주얼을 넘어, 브랜드의 숨어 있는 기적 같은 이야기와 가치를 AI 첨단 기술을 활용하여 온전한 경험으로 전환시킵니다.
        </p>
      </div>

      {/* Grid of Staggered Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {whatIDoItems.map((item, idx) => {
          const IconComponent = iconMap[item.iconName];
          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-500 flex flex-col justify-between relative overflow-hidden group interactive-hover"
            >
              {/* Outer floating light glow */}
              <div 
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-10 transition-all duration-700 blur-[30px] pointer-events-none"
                style={{ backgroundColor: item.color }}
              />

              <div>
                {/* Index & Icon */}
                <div className="flex justify-between items-center mb-8">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white relative transition-transform duration-500 group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg, ${item.color}22, ${item.color}88)` }}
                  >
                    <IconComponent className="w-5 h-5" style={{ color: item.color }} />
                    <div 
                      className="absolute inset-0 rounded-xl blur-md opacity-30 pointer-events-none"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                  <span className="font-display font-black text-white/5 group-hover:text-white/10 transition-colors duration-300 text-5xl">
                    {`0${item.id}`}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#ffffff]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-white/60 text-sm font-light font-sans leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Core Deliverables list inside card */}
              <div className="border-t border-white/5 pt-4 mt-auto">
                <div className="space-y-1.5">
                  {item.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full opacity-40 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-white/40 group-hover:text-white/75 transition-colors duration-300 font-sans">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom highlight bar */}
              <div 
                className="absolute bottom-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: item.color }}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
