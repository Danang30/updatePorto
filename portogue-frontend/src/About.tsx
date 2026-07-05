"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Braces, Code2, Database, GitBranch, Layers3, Server, ShieldCheck, Workflow } from "lucide-react";
import { api, type ProfileData } from "@/lib/api";
import { fallbackProfile } from "@/data/fallback";

const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Node.js", "Express", "REST API", "MySQL", "Git", "Vite"];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, duration: 0.7, ease: [0.19, 1, 0.22, 1] },
  }),
};

export default function About() {
  const [profile, setProfile] = useState<ProfileData>(fallbackProfile);

  useEffect(() => {
    api.getProfile()
      .then((response) => response.profile && setProfile(response.profile))
      .catch(() => setProfile(fallbackProfile));
  }, []);

  const highlights = [
    { icon: Layers3, title: "Frontend engineering", body: "Membangun antarmuka responsif dengan React, TypeScript, Tailwind, komponen reusable, dan animasi yang tetap ringan." },
    { icon: Server, title: "Backend engineering", body: "Menyusun REST API dengan Node.js dan Express, termasuk routing, autentikasi, validasi request, dan error handling." },
    { icon: ShieldCheck, title: "Data integration", body: "Menghubungkan aplikasi dengan MySQL agar data profil, proyek, pesan, dan konten bisa disimpan serta dikelola dengan rapi." },
  ];

  const workflow = [
    { icon: Code2, label: "Frontend", text: "React + TypeScript" },
    { icon: Workflow, label: "API", text: "Node.js + Express" },
    { icon: Database, label: "Data", text: "MySQL schema" },
    { icon: GitBranch, label: "Workflow", text: "Git + Vite build" },
  ];

  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto grid max-w-6xl gap-12 xl:grid-cols-[0.85fr_1.15fr] xl:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-indigo-100 via-white to-sky-100 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white p-5 shadow-[0_30px_100px_rgba(15,23,42,0.10)]">
            <img
              src={profile.avatar_url || fallbackProfile.avatar_url || ""}
              alt={profile.name}
              className="aspect-square w-full rounded-[2rem] bg-slate-100 object-cover"
            />
            <div className="mt-5 rounded-[1.5rem] bg-slate-950 p-5 text-white">
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                <Braces size={15} /> Fullstack Profile
              </div>
              <p className="text-sm leading-6 text-slate-300">{profile.summary}</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-sm font-black uppercase tracking-[0.35em] text-indigo-600">Tentang saya</p>
            <h2 className="max-w-3xl text-5xl font-black tracking-[-0.06em] text-slate-950 md:text-7xl">
              Saya membangun web app dari interface sampai data.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Fokus saya adalah pengembangan fullstack: membangun UI yang jelas, menghubungkannya dengan API, menyimpan data ke MySQL, lalu merapikan alur kerja agar website mudah dikembangkan. Fitur seperti halaman pengelolaan konten atau operasi data saya tempatkan sebagai bagian dari proyek, bukan sebagai nama skill yang ditempel asal-asalan.
            </p>
          </motion.div>

          <div className="grid gap-4 lg:grid-cols-3">
            {highlights.map((item, index) => (
              <motion.div
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -8 }}
                key={item.title}
                className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-xl"
              >
                <item.icon className="mb-8 text-indigo-600" />
                <h3 className="font-black text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.body}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-3 rounded-[1.5rem] border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur-xl sm:grid-cols-2 xl:grid-cols-4">
            {workflow.map((item) => (
              <div key={item.label} className="rounded-2xl bg-slate-50 p-4">
                <item.icon className="mb-4 text-slate-950" size={20} />
                <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">{item.label}</p>
                <p className="mt-1 text-sm font-bold text-slate-700">{item.text}</p>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {skills.map((skill) => (
              <motion.span
                whileHover={{ y: -4, scale: 1.03 }}
                key={skill}
                className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-bold text-slate-700 shadow-sm"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
