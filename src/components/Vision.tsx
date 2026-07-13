import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function Vision() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let stars: { x: number; y: number; r: number; d: number; speed: number; alpha: number }[] = [];
    const starCount = 80;

    const resize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 600;
    };

    window.addEventListener("resize", resize);
    resize();

    // Init starry particles
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        d: Math.random() * starCount,
        speed: Math.random() * 0.15 + 0.05,
        alpha: Math.random(),
      });
    }

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Cosmic radial ambient overlay
      const grad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        50,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width / 1.5
      );
      grad.addColorStop(0, "rgba(10, 2, 20, 0.5)");
      grad.addColorStop(1, "rgba(5, 5, 5, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw starry dots
      stars.forEach((s) => {
        s.y -= s.speed;
        if (s.y < 0) {
          s.y = canvas.height;
          s.x = Math.random() * canvas.width;
        }

        s.alpha += 0.005;
        const opacity = Math.abs(Math.sin(s.alpha)) * 0.7 + 0.1;

        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="relative py-24 md:py-36 px-4 rounded-3xl overflow-hidden glass-panel border border-white/5 select-none w-full max-w-5xl mx-auto my-12">
      {/* Starry Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-60"
      />

      {/* Content wrapper with z-index */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-10 md:gap-14">
        {/* Animated small brand badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/50 tracking-widest uppercase font-mono"
        >
          <Sparkles className="w-3.5 h-3.5 text-neon-blue animate-pulse" />
          <span>PRODUCER STATEMENT</span>
        </motion.div>

        {/* Big Vision Title Statements - Staggered lines */}
        <div className="space-y-6 md:space-y-8 tracking-tight">
          <motion.h3
            initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-2xl md:text-4xl lg:text-5xl font-bold font-display text-white/50"
          >
            "AI는 사람을 대신하는 기술이 아닙니다."
          </motion.h3>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display leading-tight text-white"
          >
            사람의 상상력을 <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-soft-cyan to-neon-purple font-black">
              더 멀리 확장하는 도구
            </span>
            입니다.
          </motion.h2>
        </div>

        {/* Concluding sentence with massive spacing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/70 text-base md:text-xl font-light font-sans max-w-2xl leading-relaxed border-t border-white/5 pt-8 md:pt-10"
        >
          저는 브랜드와 AI를 유연하고 유기적으로 연결하여 <br />
          사람들의 기억 속에 영원히 지워지지 않는 <br />
          <span className="text-white font-medium">경이로운 브랜드 경험</span>을 창조하고 있습니다.
        </motion.div>

        {/* Interactive Cosmic Floating Ring */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.05, 1],
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="w-16 h-16 rounded-full border border-dashed border-white/10 flex items-center justify-center opacity-30 mt-4"
        >
          <div className="w-8 h-8 rounded-full border border-white/10" />
        </motion.div>
      </div>
    </div>
  );
}
