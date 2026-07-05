"use client";

import { motion, type Variants } from "framer-motion";
import { Code2, Database, LayoutDashboard, Network, Server, Sparkles } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    body: "Membangun tampilan responsif dan interaktif menggunakan React, TypeScript, Tailwind CSS, serta komponen yang mudah dipakai ulang.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Responsive UI"],
  },
  {
    icon: Server,
    title: "Backend Development",
    body: "Membuat REST API, routing, autentikasi, validasi request, middleware, dan alur backend menggunakan Node.js serta Express.",
    tags: ["Node.js", "Express", "REST API", "Auth"],
  },
  {
    icon: Database,
    title: "Database Integration",
    body: "Menyusun struktur database MySQL, relasi data, query, dan koneksi backend agar aplikasi tidak hanya cantik di layar.",
    tags: ["MySQL", "Schema", "Query", "CRUD Logic"],
  },
  {
    icon: LayoutDashboard,
    title: "Admin Management System",
    body: "Membangun panel admin sebagai fitur proyek untuk mengelola konten, data proyek, pesan masuk, dan profil website.",
    tags: ["Admin Panel", "Content", "Messages", "Protected Route"],
  },
];

const variants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, duration: 0.65, ease: [0.19, 1, 0.22, 1] },
  }),
};

export default function Services() {
  return (
    <section id="services" className="px-5 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
          className="grid gap-6 xl:grid-cols-[0.9fr_0.62fr] xl:items-end"
        >
          <div className="space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-indigo-600 shadow-sm backdrop-blur-xl">
              <Sparkles size={15} /> What I Do
            </p>
            <h2 className="max-w-4xl text-5xl font-black tracking-[-0.06em] text-slate-950 md:text-7xl">
              Saya menangani web dari tampilan sampai sistem pengelolaan.
            </h2>
          </div>
          <p className="text-sm leading-7 text-slate-500">
            Bagian ini menjelaskan layanan teknis secara lebih rapi. Skill tetap berupa teknologi dan kemampuan, sementara admin, CRUD, dan dashboard ditempatkan sebagai fitur yang dibangun di dalam proyek. Klasifikasi akhirnya tidak berantakan, kejutan kecil yang layak dirayakan diam-diam.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              custom={index}
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl"
            >
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-indigo-100 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100" />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[1.25rem] bg-slate-950 text-white shadow-lg shadow-slate-900/15 transition duration-300 group-hover:rotate-3 group-hover:scale-105">
                  <service.icon size={22} />
                </div>
                <div className="min-w-0 space-y-4">
                  <div>
                    <h3 className="text-2xl font-black tracking-[-0.03em] text-slate-950">{service.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-500">{service.body}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_30px_100px_rgba(15,23,42,0.18)] md:p-8"
        >
          <div className="grid gap-6 md:grid-cols-[0.65fr_1.35fr] md:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-sky-300">
                <Network size={15} /> Workflow
              </p>
              <h3 className="mt-4 text-3xl font-black tracking-[-0.04em] md:text-4xl">Interface → API → Database</h3>
            </div>
            <p className="text-sm leading-7 text-slate-300">
              Alur kerja saya dimulai dari kebutuhan pengguna, diterjemahkan ke antarmuka, disambungkan ke API, lalu disimpan dalam database. Hasilnya bukan hanya halaman yang enak dilihat, tetapi sistem yang bisa dipakai dan dikelola.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
