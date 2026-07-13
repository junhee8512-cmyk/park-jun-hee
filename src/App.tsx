import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Sparkles, MessageSquare, ArrowUpRight, Menu, X } from "lucide-react";
import { Project } from "./types";

// Import custom sections
import BackgroundParticles from "./components/BackgroundParticles";
import CursorEffect from "./components/CursorEffect";
import HeroSection from "./components/HeroSection";
import Whoweare from "./components/Whoweare";
import WhatIDo from "./components/WhatIDo";
import InteractiveGraph from "./components/InteractiveGraph";
import WorkingProcess from "./components/WorkingProcess";
import ProjectCard from "./components/ProjectCard";
import Vision from "./components/Vision";
import Footer from "./components/Footer";

const projectsList: Project[] = [
  {
    id: "jeju",
    title: "Jeju Branding",
    category: "BX Design",
    description: "제주의 태고적 자연경관과 고유 가치를 미니멀 그리드 미학으로 녹여낸 브랜드 통합 아이덴티티 시스템.",
    imageUrl: "",
    accentColor: "#22d3ee", // Clean Cyan
    tags: ["Brand Identity", "AI Visual Setup", "Design Guidelines"],
  },
  {
    id: "sulkum",
    title: "SULKUM (설큼)",
    category: "Packaging System",
    description: "전통과 현대의 경계를 허무는 한국 전통주 브랜드. 감각적인 패키지 및 시나리오 지향적 매니페스토 설계.",
    imageUrl: "",
    accentColor: "#a855f7", // Clean Purple
    tags: ["Package BX", "Typography Art", "Slogan Script"],
  },
  {
    id: "puchon",
    title: "Dear Puchon",
    category: "Interactive Media",
    description: "시민들의 숨겨진 수천 장의 사진첩과 기억의 파편들을 AI 회화로 완전 가공해 낸 참여형 온·오프라인 전시.",
    imageUrl: "",
    accentColor: "#06b6d4", // Deep Cyan
    tags: ["Prompt Architecture", "Curating", "Interactive Map"],
  },
  {
    id: "yeongam",
    title: "영암 BI",
    category: "BI Design",
    description: "전통 유산의 정신과 역동적 에너지를 현대적 상징 심볼에 온전히 박제시킨 지자체 브랜드 마크 디자인.",
    imageUrl: "",
    accentColor: "#8b5cf6", // Indigo-Purple
    tags: ["Manifesto Design", "Grid Mapping", "Corporate Logo"],
  },
  {
    id: "char",
    title: "3D Character (IP)",
    category: "3D IP System",
    description: "언리얼 5 공간 연산과 Midjourney 디바이스 결합을 통해 탄생한 오리지널 가상 휴먼 페르소나 및 자산화.",
    imageUrl: "",
    accentColor: "#6366f1", // Clean Indigo
    tags: ["3D Modeling", "World Setting", "Concept Sheet"],
  },
  {
    id: "yt",
    title: "YouTube Series",
    category: "Digital Content",
    description: "시나리오 작성, 음성 가공, 컷 연출까지 생성형 AI 파이프라인으로 전 공정을 통제하여 발행한 공상과학 시리즈.",
    imageUrl: "",
    accentColor: "#4f46e5", // Deep Indigo
    tags: ["Sci-Fi Universe", "Sound Sequence", "AI Movie Engine"],
  },
  {
    id: "comm",
    title: "AI Commercial",
    category: "AI Cinematics",
    description: "초감각 글로벌 가젯 브랜드를 위한 초고해상도 AI 비디오 렌더 및 물리 연동 기반의 시네마틱 필름.",
    imageUrl: "",
    accentColor: "#ffffff", // Pure White
    tags: ["3D Simulation", "60fps Video Upscale", "Brand Ads"],
  },
];

export default function App() {
  const [showHeader, setShowHeader] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Scroll logic: hide header when scrolling down, show when scrolling up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (previous !== undefined && latest > previous && latest > 150) {
      setShowHeader(false); // scrolling down
    } else {
      setShowHeader(true); // scrolling up
    }
  });

  const navItems = [
    { name: "Philosophy", targetId: "who-am-i" },
    { name: "Capabilities", targetId: "capabilities" },
    { name: "Strengths", targetId: "strengths" },
    { name: "Process", targetId: "process" },
    { name: "Projects", targetId: "projects" },
    { name: "Vision", targetId: "vision" },
  ];

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white font-sans selection:bg-neon-blue/20 selection:text-white overflow-hidden">
      {/* Background Accents / Glows */}
      <div className="absolute top-[-5%] right-[-10%] w-[500px] h-[500px] bg-electric-blue/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-neon-blue/8 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* 3D Particle ambient background */}
      <BackgroundParticles />

      {/* Cursor feedback spotlight overlay */}
      <CursorEffect />

      {/* Floating Header Navbar (Apple style minimal) */}
      <motion.header
        className="fixed top-0 left-0 right-0 h-16 md:h-20 z-40 flex items-center justify-between px-6 md:px-12 backdrop-blur-md bg-transparent/20 border-b border-white/5"
        animate={{ y: showHeader ? 0 : -80 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Logo block */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 cursor-pointer interactive-hover group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-blue to-neon-purple flex items-center justify-center text-white relative shadow-[0_0_15px_rgba(0,114,255,0.2)]">
            <Sparkles className="w-4 h-4" />
            <div className="absolute inset-0 rounded-lg blur-md bg-neon-blue/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight font-display text-white">AI Creator 박준희</span>
            <span className="text-[9px] font-mono text-white/40 tracking-wider">CREATIVE PORTFOLIO</span>
          </div>
        </div>

        {/* Desktop nav menu */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest uppercase">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleNavClick(item.targetId)}
              className="text-white/50 hover:text-white transition-colors duration-300 relative py-1.5 cursor-pointer interactive-hover group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-neon-blue group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* Desktop CTA contact trigger */}
        <div className="hidden lg:flex items-center">
          <a
            href="mailto:junhee8512@gmail.com"
            className="flex items-center gap-2 px-5 py-2 text-xs font-mono uppercase tracking-widest rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 select-none interactive-hover group"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white/50 group-hover:text-white transition-colors duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center border border-white/5 hover:border-white/15 bg-white/2 transition-all duration-300 text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.header>

      {/* Mobile drawer side overlay */}
      <motion.div
        className="fixed inset-0 bg-[#050505]/95 z-30 lg:hidden flex flex-col justify-center items-center gap-8 backdrop-blur-lg"
        initial={{ opacity: 0, x: "100%" }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, x: mobileMenuOpen ? "0%" : "100%" }}
        transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
      >
        <div className="flex flex-col gap-6 text-center text-lg font-display uppercase tracking-widest">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleNavClick(item.targetId)}
              className="text-white/60 hover:text-white transition-colors duration-300"
            >
              {item.name}
            </button>
          ))}
          <a
            href="mailto:junhee8512@gmail.com"
            className="mt-8 px-6 py-3 rounded-full border border-white/10 text-sm font-mono uppercase tracking-wider text-neon-blue hover:bg-white/5"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get in Touch
          </a>
        </div>
      </motion.div>

      {/* MAIN CONTAINER */}
      <main className="relative pt-16 md:pt-20">
        
        {/* HERO SECTION */}
        <section id="hero" className="w-full">
          <HeroSection />
        </section>

        {/* SECTION 2: WHO AM I / WHY BRAND */}
        <section id="who-am-i" className="w-full border-t border-white/5 py-16 md:py-28 relative">
          <Whoweare />
        </section>

        {/* SECTION 3: CAPABILITIES (내가 하는 일) */}
        <section id="capabilities" className="w-full border-t border-white/5 py-16 md:py-28 relative">
          <WhatIDo />
        </section>

        {/* SECTION 4: STRENGTHS (Circular interactive graph) */}
        <section id="strengths" className="w-full border-t border-white/5 py-16 md:py-28 relative bg-[#050505]">
          <div className="max-w-4xl mx-auto text-center px-4 mb-8">
            <span className="text-xs uppercase tracking-widest text-neon-purple font-mono block mb-2">My Superpowers</span>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-4">
              Strength
            </h2>
            <p className="text-white/50 text-sm md:text-base font-light max-w-lg mx-auto leading-relaxed">
              기획과 테크의 융합 점수를 한 눈에 모니터링하세요. 각 다각형 정점을 선택해 디테일한 기술 지표를 감상할 수 있습니다.
            </p>
          </div>
          <InteractiveGraph />
        </section>

        {/* SECTION 5: WORKING PROCESS (Timeline line drawing) */}
        <section id="process" className="w-full border-t border-white/5 py-16 md:py-28 relative">
          <div className="max-w-4xl mx-auto text-center px-4 mb-16">
            <span className="text-xs uppercase tracking-widest text-soft-cyan font-mono block mb-2">Precision workflow</span>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-4">
              Working Process
            </h2>
            <p className="text-white/50 text-sm md:text-base font-light max-w-lg mx-auto leading-relaxed">
              아이디어를 도출하고 실시간 피드백을 축적하며 완전한 브랜드 자산으로 다듬어내기까지의 완결된 프로세스 스크롤 루프입니다.
            </p>
          </div>
          <WorkingProcess />
        </section>

        {/* SECTION 6: REPRESENTATIVE PROJECTS (3D tilting grid) */}
        <section id="projects" className="w-full border-t border-white/5 py-16 md:py-28 relative">
          <div className="max-w-5xl mx-auto px-4 mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-neon-blue font-mono block mb-2">Showcase</span>
                <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
                  대표 프로젝트
                </h2>
              </div>
              <p className="text-white/50 text-sm md:text-base font-light max-w-md leading-relaxed">
                각 카드는 마우스 각도에 따라 입체적으로 반응하는 3D Hover가 심어져 있습니다. AI 생성 도구들과 디자이너의 고강도 가이드라인이 완성한 결과물입니다.
              </p>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsList.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* SECTION 7: VISION */}
        <section id="vision" className="w-full border-t border-white/5 py-12 md:py-20 relative bg-transparent">
          <Vision />
        </section>

      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
