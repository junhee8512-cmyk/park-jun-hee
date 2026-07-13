import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Project } from "../types";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  key?: string;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  // Mouse coordinate values relative to card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring values to smooth out the rotation
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });

  // Map coordinate values to tilt angles (max tilt 10 degrees)
  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Normalize coordinates to be between -0.5 and 0.5
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5;
    
    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative aspect-[4/3] rounded-2xl cursor-none overflow-hidden group perspective-1000"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="w-full h-full rounded-2xl glass-panel relative overflow-hidden border border-white/5 group-hover:border-white/15 transition-colors duration-500 flex flex-col justify-between p-6 md:p-8"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          scale: hovered ? 1.02 : 1,
          boxShadow: hovered 
            ? `0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 30px -5px ${project.accentColor}22` 
            : "0 4px 20px -10px rgba(0, 0, 0, 0.5)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Background Subtle Gradient Glow */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${project.accentColor}11 0%, transparent 60%)`,
          }}
        />

        {/* Dynamic Scan Line Effect (OpenAI styled) */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-50 transition-opacity duration-500 overflow-hidden">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent absolute top-0 animate-scan" />
        </div>

        {/* Abstract visual background block using geometric gradients */}
        <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden pointer-events-none z-0 rounded-t-2xl opacity-45 group-hover:opacity-60 transition-opacity duration-500">
          <div 
            className="w-full h-full filter blur-[15px] opacity-40 mix-blend-screen"
            style={{
              background: `linear-gradient(135deg, ${project.accentColor}, #050505 80%)`,
            }}
          />
          {/* Faint futuristic grid overlay */}
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "20px 20px"
            }}
          />
        </div>

        {/* Card Header (Category & Year) */}
        <div className="flex justify-between items-center z-10 relative" style={{ transform: "translateZ(30px)" }}>
          <span className="text-xs font-mono uppercase tracking-widest text-white/40">
            {project.category}
          </span>
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
            <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-white transition-colors duration-300 group-hover:rotate-45" />
          </div>
        </div>

        {/* Card Footer (Title, Description, Tags) */}
        <div className="z-10 relative flex flex-col gap-3 mt-auto" style={{ transform: "translateZ(50px)" }}>
          <h3 className="text-2xl font-bold text-white tracking-tight leading-tight group-hover:text-[#ffffff] transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-white/60 text-xs md:text-sm font-sans font-light leading-relaxed max-w-[90%]">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[10px] md:text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-white/50 border border-white/5 hover:border-white/10 hover:text-white transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Glass reflection shine on tilt */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0) 100%)`,
          }}
        />
      </motion.div>
    </div>
  );
}
