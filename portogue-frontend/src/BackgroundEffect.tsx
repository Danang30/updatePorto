"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
};

const particles: Particle[] = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: (index * 37) % 100,
  top: (index * 53) % 100,
  size: 2 + (index % 4),
  duration: 10 + (index % 7),
  delay: index * 0.18,
}));

export default function BackgroundEffect() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 18 });
  const glowX = useTransform(smoothX, [-0.5, 0.5], ["-10%", "10%"]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], ["-8%", "8%"]);

  useEffect(() => {
    setMounted(true);

    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX / window.innerWidth - 0.5);
      mouseY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY]);

  if (!mounted) {
    return <div className="pointer-events-none fixed inset-0 -z-10 bg-[#f7f8fb]" />;
  }

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f7f8fb]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.12),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(14,165,233,0.10),transparent_28%),linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:auto,auto,48px_48px,48px_48px]" />

      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-300/20 blur-[120px]"
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute left-[8%] top-[18%] h-64 w-64 rounded-full border border-slate-900/5"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[12%] right-[10%] h-80 w-80 rounded-full border border-slate-900/5"
      />

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-slate-900/20"
          style={{ left: `${particle.left}%`, top: `${particle.top}%`, width: particle.size, height: particle.size }}
          animate={{ y: [-10, -46, -10], opacity: [0.18, 0.55, 0.18] }}
          transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
