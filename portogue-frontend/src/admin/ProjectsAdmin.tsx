import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Edit3, Plus, RefreshCcw, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, type Project } from "@/lib/api";

type ProjectForm = {
  id?: number;
  title: string;
  description: string;
  image_url: string;
  demo_url: string;
  github_url: string;
  tech_stack: string;
  status: "draft" | "published";
  is_featured: boolean;
  sort_order: number;
};

const emptyForm: ProjectForm = {
  title: "",
  description: "",
  image_url: "",
  demo_url: "",
  github_url: "",
  tech_stack: "React, TypeScript",
  status: "published",
  is_featured: true,
  sort_order: 0,
};

function toForm(project: Project): ProjectForm {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    image_url: project.image_url || "",
    demo_url: project.demo_url || "",
    github_url: project.github_url || "",
    tech_stack: project.tech_stack.join(", "),
    status: project.status,
    is_featured: Boolean(project.is_featured),
    sort_order: project.sort_order || 0,
  };
}

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const filteredProjects = useMemo(() => {
    const keyword = query.toLowerCase();
    return projects.filter((project) => project.title.toLowerCase().includes(keyword) || project.description.toLowerCase().includes(keyword));
  }, [projects, query]);

  const loadProjects = async () => {
    setError("");
    try {
      const response = await api.getAdminProjects();
      setProjects(response.projects);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat proyek.");
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const updateField = <K extends keyof ProjectForm>(field: K, value: ProjectForm[K]) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setSuccess("");
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const payload = {
      ...form,
      tech_stack: form.tech_stack.split(",").map((item) => item.trim()).filter(Boolean),
    };

    try {
      const notice = form.id ? "Proyek berhasil diperbarui." : "Proyek berhasil dibuat.";
      if (form.id) {
        await api.updateProject(form.id, payload);
      } else {
        await api.createProject(payload);
      }
      resetForm();
      await loadProjects();
      setSuccess(notice);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Data gagal disimpan.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (project: Project) => {
    setForm(toForm(project));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (project: Project) => {
    const confirmed = window.confirm(`Hapus proyek "${project.title}"?`);
    if (!confirmed) return;

    try {
      await api.deleteProject(project.id);
      await loadProjects();
      setSuccess("Proyek berhasil dihapus.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Proyek gagal dihapus.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.25em] text-indigo-600">Content manager</p>
          <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] text-slate-950">Kelola Projects</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Tambah, edit, publish, atau hapus proyek portfolio dari MySQL.</p>
        </div>
        <Button onClick={resetForm} variant="ghost" className="rounded-full border border-slate-200 bg-white px-5 font-bold text-slate-700">
          <Plus size={17} className="mr-2" /> Data baru
        </Button>
      </div>

      {(error || success) && (
        <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${error ? "border border-rose-100 bg-rose-50 text-rose-700" : "border border-emerald-100 bg-emerald-50 text-emerald-700"}`}>
          {error || success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-5 lg:grid-cols-2">
          <label className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Judul</span>
            <Input value={form.title} onChange={(event) => updateField("title", event.target.value)} required className="h-12 rounded-2xl" />
          </label>
          <label className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Tech stack</span>
            <Input value={form.tech_stack} onChange={(event) => updateField("tech_stack", event.target.value)} placeholder="React, MySQL, Express" className="h-12 rounded-2xl" />
          </label>
        </div>

        <label className="mt-5 block space-y-2">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Deskripsi</span>
          <Textarea value={form.description} onChange={(event) => updateField("description", event.target.value)} required className="min-h-28 rounded-2xl" />
        </label>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <label className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Image URL</span>
            <Input value={form.image_url} onChange={(event) => updateField("image_url", event.target.value)} className="h-12 rounded-2xl" />
          </label>
          <label className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Demo URL</span>
            <Input value={form.demo_url} onChange={(event) => updateField("demo_url", event.target.value)} className="h-12 rounded-2xl" />
          </label>
          <label className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Github URL</span>
            <Input value={form.github_url} onChange={(event) => updateField("github_url", event.target.value)} className="h-12 rounded-2xl" />
          </label>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <label className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Status</span>
            <select value={form.status} onChange={(event) => updateField("status", event.target.value as ProjectForm["status"])} className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700">
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Urutan</span>
            <Input type="number" value={form.sort_order} onChange={(event) => updateField("sort_order", Number(event.target.value))} className="h-12 rounded-2xl" />
          </label>
          <label className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-700">
            <input type="checkbox" checked={form.is_featured} onChange={(event) => updateField("is_featured", event.target.checked)} className="h-4 w-4" />
            Featured project
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button disabled={loading} className="rounded-full bg-slate-950 px-6 font-bold text-white hover:bg-slate-800">
            <Save size={17} className="mr-2" /> {loading ? "Menyimpan..." : form.id ? "Update Proyek" : "Simpan Proyek"}
          </Button>
          <Button type="button" onClick={resetForm} variant="ghost" className="rounded-full border border-slate-200 bg-white px-6 font-bold text-slate-700">
            <RefreshCcw size={17} className="mr-2" /> Reset
          </Button>
        </div>
      </form>

      <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-black text-slate-950">Daftar Proyek</h2>
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari proyek..." className="h-11 rounded-full md:max-w-sm" />
        </div>

        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article key={project.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} className="rounded-[1.25rem] border border-slate-100 bg-slate-50 p-4">
              <div className="flex gap-4">
                <img src={project.image_url || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80"} alt={project.title} className="h-24 w-28 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-black text-slate-950">{project.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">{project.description}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500">{project.status}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech_stack.slice(0, 4).map((tech) => <span key={tech} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-slate-500">{tech}</span>)}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button type="button" onClick={() => handleEdit(project)} variant="ghost" className="rounded-full border border-slate-200 bg-white font-bold text-slate-700">
                  <Edit3 size={16} className="mr-2" /> Edit
                </Button>
                <Button type="button" onClick={() => void handleDelete(project)} variant="ghost" className="rounded-full border border-rose-100 bg-white font-bold text-rose-600 hover:bg-rose-50">
                  <Trash2 size={16} className="mr-2" /> Hapus
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
