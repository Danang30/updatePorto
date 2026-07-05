"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Github,
  GitBranch,
  Layers3,
  Server,
  Sparkles,
} from "lucide-react";
import { api, type Project } from "@/lib/api";
import { fallbackProjects } from "@/data/fallback";

type FilterValue = "all" | "webapp" | "frontend" | "backend" | "landing";

type ProjectMeta = {
  category: string;
  role: string;
  outcome: string;
  focus: string[];
  metrics: { label: string; value: string }[];
};

const filters: { label: string; value: FilterValue }[] = [
  { label: "Semua", value: "all" },
  { label: "Web App", value: "webapp" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "Landing Page", value: "landing" },
];

const capabilityCards = [
  { icon: Code2, title: "Frontend", body: "React, TypeScript, Tailwind, responsive layout, reusable component, dan motion system." },
  { icon: Server, title: "Backend", body: "Node.js, Express, routing, middleware, validasi request, dan struktur controller/model." },
  { icon: Database, title: "Database", body: "MySQL schema, relasi data sederhana, query, dan integrasi data ke aplikasi." },
  { icon: GitBranch, title: "Workflow", body: "Environment config, folder structure, reusable utility, versioning, dan build Vite." },
];

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.19, 1, 0.22, 1] },
  },
};

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.19, 1, 0.22, 1] },
  },
};

function normalizeText(project: Project) {
  return `${project.slug} ${project.title} ${project.description} ${project.tech_stack.join(" ")}`.toLowerCase();
}

function matchesFilter(project: Project, filter: FilterValue) {
  if (filter === "all") return true;
  const text = normalizeText(project);

  if (filter === "webapp") return text.includes("web app") || text.includes("cms") || text.includes("management") || text.includes("catalog") || text.includes("portfolio");
  if (filter === "frontend") return text.includes("frontend") || text.includes("react") || text.includes("tailwind") || text.includes("motion") || text.includes("interface");
  if (filter === "backend") return text.includes("backend") || text.includes("api") || text.includes("express") || text.includes("node") || text.includes("mysql");
  if (filter === "landing") return text.includes("landing") || text.includes("company profile") || text.includes("portfolio");

  return true;
}

function getProjectMeta(project: Project): ProjectMeta {
  const text = normalizeText(project);

  if (text.includes("portfolio")) {
    return {
      category: "Fullstack Web App",
      role: "Membangun landing page, integrasi REST API, autentikasi, skema MySQL, dan alur pengelolaan konten.",
      outcome: "Portofolio bisa menampilkan data dinamis, menerima pesan, dan memperbarui konten tanpa mengubah source code secara langsung.",
      focus: ["React page architecture", "REST API integration", "MySQL content storage", "Protected content flow"],
      metrics: [
        { label: "Layer", value: "3" },
        { label: "Stack", value: "5+" },
        { label: "Mode", value: "Fullstack" },
      ],
    };
  }

  if (text.includes("catalog") || text.includes("product")) {
    return {
      category: "Business Web App",
      role: "Menyusun alur katalog, halaman detail, pencarian, filter kategori, form inquiry, API produk, dan penyimpanan data.",
      outcome: "Data produk lebih mudah ditampilkan, dicari, dan diperbarui. Aplikasi tidak bergantung pada hardcode konten.",
      focus: ["Product listing", "Search and filter", "API data flow", "Inquiry handling"],
      metrics: [
        { label: "Flow", value: "Catalog" },
        { label: "Data", value: "Dynamic" },
        { label: "Role", value: "Fullstack" },
      ],
    };
  }

  if (text.includes("api") || text.includes("backend") || text.includes("mysql")) {
    return {
      category: "Backend Service",
      role: "Menyusun endpoint, model database, autentikasi token, validasi payload, helper response, dan koneksi MySQL.",
      outcome: "Frontend memiliki sumber data yang konsisten untuk membaca, menyimpan, dan memperbarui konten aplikasi.",
      focus: ["Express routing", "Request validation", "Database query", "Error handling"],
      metrics: [
        { label: "API", value: "REST" },
        { label: "Auth", value: "Token" },
        { label: "DB", value: "MySQL" },
      ],
    };
  }

  return {
    category: "Frontend Landing Page",
    role: "Mendesain dan membangun tampilan responsif dengan struktur section yang jelas, komponen konsisten, dan motion yang ringan.",
    outcome: "Halaman lebih mudah dipahami pengunjung, cepat diakses, dan lebih kuat untuk personal branding atau promosi layanan.",
    focus: ["Responsive layout", "Motion system", "CTA structure", "Reusable sections"],
    metrics: [
      { label: "UI", value: "Clean" },
      { label: "Motion", value: "Soft" },
      { label: "Goal", value: "Branding" },
    ],
  };
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState<FilterValue>("all");

  useEffect(() => {
    api
      .getPublicProjects()
      .then((response) => response.projects.length && setProjects(response.projects))
      .catch(() => setProjects(fallbackProjects));
  }, []);

  const visibleProjects = useMemo(() => projects.filter((project) => matchesFilter(project, filter)), [projects, filter]);
  const selectedProject = useMemo(() => visibleProjects[active] || visibleProjects[0] || fallbackProjects[0], [active, visibleProjects]);
  const selectedMeta = useMemo(() => getProjectMeta(selectedProject), [selectedProject]);

  const projectStats = useMemo(() => {
    const published = projects.filter((project) => project.status === "published").length;
    const featured = projects.filter((project) => Boolean(project.is_featured)).length;
    const tech = new Set(projects.flatMap((project) => project.tech_stack));

    return [
      { label: "Published works", value: String(published).padStart(2, "0") },
      { label: "Featured cases", value: String(featured).padStart(2, "0") },
      { label: "Technologies", value: String(tech.size).padStart(2, "0") },
    ];
  }, [projects]);

  const updateFilter = (value: FilterValue) => {
    setFilter(value);
    setActive(0);
  };

  return (
    <section id="projects" className="px-5 py-28 sm:px-6">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        className="mx-auto max-w-6xl space-y-10"
      >
        <div className="grid gap-6 xl:grid-cols-[0.95fr_0.62fr] xl:items-end">
          <div className="space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-indigo-600 shadow-sm backdrop-blur-xl">
              <Layers3 size={15} /> Selected development works
            </p>
            <h2 className="max-w-4xl text-5xl font-black tracking-[-0.06em] text-slate-950 md:text-7xl">
              Proyek dibuat sebagai sistem, bukan pajangan halaman.
            </h2>
          </div>
          <p className="text-sm leading-7 text-slate-500">
            Bagian project dirapikan menjadi case study singkat: jenis proyek, peran teknis, output, stack, dan bagian yang dikerjakan. Jadi pengunjung langsung paham kemampuan fullstack kamu tanpa harus menebak-nebak seperti membaca log error jam dua pagi.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {projectStats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="rounded-[1.75rem] border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-xl"
            >
              <p className="text-4xl font-black tracking-[-0.05em] text-slate-950">{item.value}</p>
              <p className="mt-1 text-xs font-black uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
            </motion.div>
          ))}
        </div>

        <LayoutGroup>
          <div className="inline-flex max-w-full flex-wrap gap-2 rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-2 shadow-sm backdrop-blur-xl sm:rounded-full">
            {filters.map((item) => {
              const isActive = item.value === filter;
              return (
                <button
                  type="button"
                  key={item.value}
                  onClick={() => updateFilter(item.value)}
                  className={`relative rounded-full px-4 py-2 text-sm font-bold transition ${isActive ? "text-white" : "text-slate-600 hover:text-slate-950"}`}
                >
                  {isActive && <motion.span layoutId="project-filter-pill" className="absolute inset-0 rounded-full bg-slate-950 shadow-lg shadow-slate-900/15" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr] xl:items-start">
          <motion.div variants={listVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="space-y-3 xl:sticky xl:top-28">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const isActive = index === active;
                const meta = getProjectMeta(project);
                return (
                  <motion.button
                    layout
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, x: -18, transition: { duration: 0.22 } }}
                    type="button"
                    key={project.id}
                    onClick={() => setActive(index)}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.985 }}
                    className={`group relative w-full overflow-hidden rounded-[1.75rem] border p-5 text-left transition ${
                      isActive
                        ? "border-slate-950 bg-slate-950 text-white shadow-2xl shadow-slate-900/20"
                        : "border-slate-200/80 bg-white/80 text-slate-950 shadow-sm backdrop-blur-xl hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-project-glow"
                        className="absolute inset-x-8 -top-24 h-36 rounded-full bg-indigo-400/20 blur-3xl"
                        transition={{ duration: 0.35 }}
                      />
                    )}
                    <div className="relative flex min-w-0 items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className={`text-xs font-black uppercase tracking-[0.25em] ${isActive ? "text-sky-300" : "text-indigo-500"}`}>0{index + 1} · {meta.category}</p>
                        <h3 className="mt-3 break-words text-xl font-black tracking-tight sm:text-2xl">{project.title}</h3>
                        <p className={`mt-2 line-clamp-2 text-sm leading-6 ${isActive ? "text-slate-300" : "text-slate-500"}`}>{meta.outcome}</p>
                      </div>
                      <ArrowUpRight className={`shrink-0 transition group-hover:rotate-45 ${isActive ? "text-white" : "text-slate-400"}`} />
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>

            {!visibleProjects.length && (
              <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white p-6 text-sm font-semibold text-slate-500">
                Tidak ada proyek di kategori ini. Tambahkan data proyek yang relevan lewat admin.
              </div>
            )}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.article
              key={selectedProject.id}
              initial={{ opacity: 0, y: 26, scale: 0.985, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, scale: 0.985, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_34px_110px_rgba(15,23,42,0.13)]"
            >
              <div className="relative aspect-[16/9] min-h-[260px] overflow-hidden bg-slate-100">
                <motion.img
                  key={selectedProject.image_url}
                  src={selectedProject.image_url || fallbackProjects[0].image_url || ""}
                  alt={selectedProject.title}
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute inset-x-5 top-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="max-w-[calc(100%-6rem)] rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                    {selectedMeta.category}
                  </span>
                  <div className="flex gap-2">
                    <a href={selectedProject.github_url || "#"} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-xl transition hover:bg-white hover:text-slate-950" aria-label="Github project">
                      <Github size={17} />
                    </a>
                    <a href={selectedProject.demo_url || "#"} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-xl transition hover:bg-white hover:text-slate-950" aria-label="Live demo">
                      <ExternalLink size={17} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-7 p-5 sm:p-6 md:p-8">
                <div className="space-y-4">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-indigo-600">Case study</p>
                  <h3 className="max-w-3xl break-words text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">{selectedProject.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech_stack.map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.35 }}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {selectedMeta.metrics.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + index * 0.07, duration: 0.42 }}
                      className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4"
                    >
                      <p className="text-2xl font-black tracking-[-0.05em] text-slate-950">{item.value}</p>
                      <p className="mt-1 text-[11px] font-black uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
                    </motion.div>
                  ))}
                </div>

                <p className="max-w-3xl text-base leading-7 text-slate-600">{selectedProject.description}</p>

                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-indigo-600">Role teknis</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{selectedMeta.role}</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-indigo-600">Output</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{selectedMeta.outcome}</p>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-slate-500">Bagian yang dikerjakan</p>
                  <div className="grid gap-3 lg:grid-cols-2">
                    {selectedMeta.focus.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + index * 0.06, duration: 0.36 }}
                        className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-700"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 transition group-hover:scale-110">
                          <CheckCircle2 size={17} />
                        </span>
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <motion.div variants={listVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {capabilityCards.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover={{ y: -8, rotate: -0.4 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group rounded-[1.65rem] border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-xl"
            >
              <div className="mb-8 grid h-11 w-11 place-items-center rounded-2xl bg-slate-50 text-indigo-600 transition group-hover:-rotate-3 group-hover:bg-slate-950 group-hover:text-white">
                <item.icon size={20} />
              </div>
              <h3 className="font-black text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{item.body}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_30px_100px_rgba(15,23,42,0.16)] md:p-8"
        >
          <div className="relative grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sky-400/20 blur-3xl" />
            <div className="relative">
              <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-sky-300"><Sparkles size={15} /> Project value</p>
              <h3 className="mt-3 text-3xl font-black tracking-[-0.04em]">Portofolio ini menonjolkan kemampuan membangun alur produk.</h3>
            </div>
            <p className="relative text-sm leading-7 text-slate-300">
              Teknologi ditaruh sebagai stack. Proyek ditulis sebagai sistem. Fitur seperti form, dashboard pengelolaan, dan operasi data dijelaskan sebagai bagian dari solusi, bukan ditempel sebagai label skill. Hasilnya lebih rapi, lebih meyakinkan, dan tidak terlihat seperti template yang baru ganti nama.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
