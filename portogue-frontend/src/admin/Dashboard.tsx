import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FolderKanban, Mail, Newspaper, RadioTower } from "lucide-react";
import { api, type DashboardStats } from "@/lib/api";

const emptyStats: DashboardStats = {
  totalProjects: 0,
  publishedProjects: 0,
  totalMessages: 0,
  unreadMessages: 0,
  recentMessages: [],
  recentProjects: [],
};

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>(emptyStats);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getDashboardStats()
      .then(setStats)
      .catch((err) => setError(err instanceof Error ? err.message : "Gagal memuat dashboard."));
  }, []);

  const cards = [
    { label: "Total Proyek", value: stats.totalProjects, icon: FolderKanban, helper: "Semua data proyek" },
    { label: "Published", value: stats.publishedProjects, icon: RadioTower, helper: "Tampil di landing page" },
    { label: "Pesan Masuk", value: stats.totalMessages, icon: Mail, helper: "Dari form kontak" },
    { label: "Belum Dibaca", value: stats.unreadMessages, icon: Newspaper, helper: "Butuh respons" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.25em] text-indigo-600">Dashboard</p>
          <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] text-slate-950">Ringkasan Admin</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Pantau konten, pesan, dan status portfolio dari satu tempat.</p>
        </div>
      </div>

      {error && <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</div>}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white">
                <card.icon size={20} />
              </div>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">Live</span>
            </div>
            <p className="mt-8 text-sm font-semibold text-slate-500">{card.label}</p>
            <p className="mt-1 text-4xl font-black tracking-tight text-slate-950">{card.value}</p>
            <p className="mt-2 text-xs text-slate-500">{card.helper}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">Pesan terbaru</h2>
          <div className="mt-5 space-y-3">
            {stats.recentMessages.length === 0 && <p className="text-sm text-slate-500">Belum ada pesan.</p>}
            {stats.recentMessages.map((message) => (
              <div key={message.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold text-slate-950">{message.name}</p>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500">{message.status}</span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{message.subject}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">Proyek terbaru</h2>
          <div className="mt-5 space-y-3">
            {stats.recentProjects.length === 0 && <p className="text-sm text-slate-500">Belum ada proyek.</p>}
            {stats.recentProjects.map((project) => (
              <div key={project.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold text-slate-950">{project.title}</p>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500">{project.status}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">Update: {project.updated_at || "-"}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
