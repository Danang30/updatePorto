"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  Layers3,
  Server,
  Sparkles,
  TerminalSquare,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import BackgroundEffect from "./BackgroundEffect";
import { api, type ProfileData } from "@/lib/api";
import { fallbackProfile } from "@/data/fallback";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 28, opacity: 0, filter: "blur(10px)" },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
  },
};

const stackItems = ["React", "TypeScript", "Node.js", "Express", "MySQL"];

const flowItems = [
  { icon: Code2, label: "Interface", text: "React + Tailwind" },
  { icon: Server, label: "API", text: "Node.js + Express" },
  { icon: Database, label: "Database", text: "MySQL schema" },
];

const codeLines = [
  { key: "frontend", text: "const frontend = buildCleanInterface();", width: "w-[92%]" },
  { key: "api", text: "await api.connect('/projects');", width: "w-[78%]" },
  { key: "data", text: "mysql.save(messagePayload);", width: "w-[66%]" },
];

export default function Home() {
  const [profile, setProfile] = useState<ProfileData>(fallbackProfile);

  useEffect(() => {
    api
      .getProfile()
      .then((response) => {
        if (response.profile) setProfile(response.profile);
      })
      .catch(() => setProfile(fallbackProfile));
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 sm:px-6 md:pt-28">
      <BackgroundEffect />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto grid w-full max-w-6xl items-center gap-12 xl:grid-cols-[0.94fr_1.06fr]"
      >
        <div className="space-y-8">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-slate-600 shadow-sm backdrop-blur-xl">
            <Sparkles size={15} className="text-indigo-500" /> Fullstack Developer Portfolio
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl text-5xl font-black tracking-[-0.065em] text-slate-950 sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Aplikasi web yang memukau,
              <span className="relative ml-2 inline-block sm:ml-3">
                
                {/* 1. TEKS SHIMMER PREMIUM ("Bernafas" bolak-balik) */}
                  <motion.span
                    className="relative z-10 inline-block pb-1"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #4f46e5 0%, #0ea5e9 25%, #38bdf8 45%, #ffffff 50%, #38bdf8 55%, #0ea5e9 75%, #4f46e5 100%)",
                      backgroundSize: "300% auto",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      color: "transparent",
                      filter: "drop-shadow(0 0 10px rgba(56, 189, 248, 0.45))",
                    }}
                    animate={{
                      backgroundPosition: ["0% center", "100% center", "0% center"],
                      y: [0, -2, 0],
                      scale: [1, 1.035, 1],
                      filter: [
                        "drop-shadow(0 0 6px rgba(56, 189, 248, 0.35))",
                        "drop-shadow(0 0 16px rgba(14, 165, 233, 0.75))",
                        "drop-shadow(0 0 6px rgba(56, 189, 248, 0.35))",
                      ],
                    }}
                    transition={{
                      backgroundPosition: {
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      y: {
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      scale: {
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      filter: {
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                  >
                    dan berkinerja tinggi.
                  </motion.span>
                
                {/* 2. LATAR BELAKANG STABILO YANG IKUT BERNAFAS */}
                <motion.span 
                  className="absolute bottom-1 left-0 right-0 -z-0 h-4 rounded-full bg-indigo-200/40 sm:bottom-2 md:h-6"
                  // Animasi ukuran (scale) dan transparansi (opacity) yang seirama dengan teks
                  animate={{ 
                    opacity: [0.3, 0.7, 0.3],
                    scaleX: [0.97, 1.02, 0.97]
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
            </motion.h1> 

            <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg md:text-xl">
              Halo, saya <span className="font-black text-slate-950">{profile.name}</span>. Full-Stack Developer yang membangun solusi web <i>end-to-end</i>. Dari merajut antarmuka responsif dengan ekosistem React dan Tailwind, hingga menyusun arsitektur REST API Node.js yang solid. Saya memastikan aplikasi Anda tidak cuma memukau di luar, tapi berkinerja tinggi di dalam.
            </p>
          </motion.div>  

          <motion.div variants={itemVariants} className="grid gap-3 md:grid-cols-3">
            {flowItems.map((item, index) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group rounded-3xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-xl"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-900/15 transition group-hover:rotate-3 group-hover:scale-105">
                    <item.icon size={18} />
                  </div>
                  <span className="text-xs font-black text-slate-300">0{index + 1}</span>
                </div>
                <p className="text-sm font-black text-slate-950">{item.label}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <motion.a whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} href="#projects">
              <Button className="h-14 rounded-full bg-slate-950 px-8 text-base font-bold text-white shadow-xl shadow-slate-900/20 hover:bg-slate-800">
                Lihat Proyek <ArrowRight size={18} className="ml-2" />
              </Button>
            </motion.a>
            <motion.a whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} href={profile.cv_url || "#"}>
              <Button variant="ghost" className="h-14 rounded-full border border-slate-200 bg-white/75 px-8 text-base font-bold text-slate-800 shadow-sm backdrop-blur-xl hover:bg-white">
                Unduh CV <Zap size={18} className="ml-2 text-amber-500" />
              </Button>
            </motion.a>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="relative">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-5 top-10 z-10 hidden rounded-3xl border border-white/80 bg-white/85 p-4 shadow-[0_24px_70px_rgba(15,23,42,0.12)] backdrop-blur-xl md:block"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Available</p>
                <p className="text-sm font-black text-slate-950">Open for web project</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-[2.25rem] border border-white/80 bg-white/80 p-4 shadow-[0_40px_120px_rgba(15,23,42,0.16)] backdrop-blur-2xl sm:p-5"
          >
            <div className="mb-5 flex items-center justify-between rounded-[1.5rem] border border-slate-200/70 bg-slate-50/80 px-4 py-3">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-500 shadow-sm">Fullstack preview</span>
            </div>

            <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.08fr)_minmax(230px,0.92fr)]">
              <div className="relative min-w-0 overflow-hidden rounded-[2rem] bg-slate-950 p-5 text-white sm:p-6 xl:p-7">
                <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-400/20 blur-3xl" />
                <div className="absolute -bottom-16 left-10 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />

                <div className="relative mb-7 flex min-w-0 flex-wrap items-center justify-between gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-sky-300">
                    <TerminalSquare size={22} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300">/web-developer</span>
                </div>

                <p className="relative text-sm font-bold text-slate-400">Frontend · API · Database</p>
                <h2 className="relative mt-2 max-w-md break-words text-2xl font-black tracking-[-0.045em] sm:text-3xl xl:text-4xl">
                  Saya membangun web yang punya tampilan rapi dan alur sistem yang jelas.
                </h2>

                <div className="relative mt-7 space-y-3 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                  {codeLines.map((line, index) => (
                    <motion.div
                      key={line.key}
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.8 + index * 0.18, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                      className={`${line.width} origin-left overflow-hidden rounded-full bg-white/10 px-3 py-2 font-mono text-[10px] text-slate-300 sm:text-[11px]`}
                    >
                      {line.text}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid min-w-0 gap-4">
                <div className="rounded-[2rem] border border-slate-200 bg-white p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-indigo-600">Core stack</p>
                    <Braces size={17} className="text-slate-400" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {stackItems.map((item, index) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 + index * 0.08, duration: 0.45 }}
                        whileHover={{ y: -3, scale: 1.04 }}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-black text-slate-700"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <motion.div whileHover={{ y: -6 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-5">
                    <p className="text-3xl font-black tracking-[-0.05em] text-slate-950">UI</p>
                    <p className="mt-5 text-xs font-semibold leading-5 text-slate-500">Visual clean, layout konsisten, dan animasi halus.</p>
                  </motion.div>
                  <motion.div whileHover={{ y: -6 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-5">
                    <p className="text-3xl font-black tracking-[-0.05em] text-slate-950">DB</p>
                    <p className="mt-5 text-xs font-semibold leading-5 text-slate-500">Data tersimpan, terstruktur, dan siap dikelola.</p>
                  </motion.div>
                </div>

                {/* Box ini juga menggunakan easeInOut agar seirama dengan teks */}
                <motion.div
                  style={{
                    backgroundImage: "linear-gradient(110deg, #eef2ff 0%, #ffffff 50%, #e0f2fe 100%)",
                    backgroundSize: "200% 200%",
                  }}
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-[1.5rem] border border-indigo-100 p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white">
                      <Layers3 size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-950">End-to-end delivery</p>
                      <p className="text-xs leading-5 text-slate-500">Dari komponen, endpoint, sampai struktur database.</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}