import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Save, UserRoundCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, type ProfileData } from "@/lib/api";
import { fallbackProfile } from "@/data/fallback";

export default function Profile() {
  const [form, setForm] = useState<ProfileData>(fallbackProfile);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.getProfile()
      .then((response) => response.profile && setForm(response.profile))
      .catch((err) => setError(err instanceof Error ? err.message : "Gagal memuat profil."));
  }, []);

  const updateField = <K extends keyof ProfileData>(field: K, value: ProfileData[K]) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.updateProfile(form);
      setForm(response.profile);
      setMessage("Profil berhasil diperbarui.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Profil gagal disimpan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.25em] text-indigo-600">Profile</p>
        <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] text-slate-950">Kelola Profil Landing Page</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Data ini dipakai di hero, about, dan informasi kontak.</p>
      </div>

      {(error || message) && (
        <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${error ? "border border-rose-100 bg-rose-50 text-rose-700" : "border border-emerald-100 bg-emerald-50 text-emerald-700"}`}>
          {error || message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid place-items-center text-center">
            <img src={form.avatar_url || fallbackProfile.avatar_url || ""} alt={form.name} className="h-40 w-40 rounded-[2rem] bg-slate-100 object-cover" />
            <h2 className="mt-5 text-2xl font-black text-slate-950">{form.name || "Nama profil"}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{form.headline || "Headline singkat"}</p>
          </div>
          <div className="mt-8 rounded-[1.5rem] bg-slate-950 p-5 text-white">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-sky-300">
              <UserRoundCog size={18} /> Preview kartu
            </div>
            <p className="text-sm leading-6 text-slate-300">Perubahan disimpan ke tabel profile dan langsung bisa dibaca frontend.</p>
          </div>
        </aside>

        <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Nama</span>
              <Input value={form.name} onChange={(event) => updateField("name", event.target.value)} required className="h-12 rounded-2xl" />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Email</span>
              <Input value={form.email} onChange={(event) => updateField("email", event.target.value)} required type="email" className="h-12 rounded-2xl" />
            </label>
          </div>

          <label className="mt-5 block space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Headline</span>
            <Input value={form.headline} onChange={(event) => updateField("headline", event.target.value)} required className="h-12 rounded-2xl" />
          </label>

          <label className="mt-5 block space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Summary</span>
            <Textarea value={form.summary} onChange={(event) => updateField("summary", event.target.value)} required className="min-h-36 rounded-2xl" />
          </label>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Telepon</span>
              <Input value={form.phone || ""} onChange={(event) => updateField("phone", event.target.value)} className="h-12 rounded-2xl" />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Lokasi</span>
              <Input value={form.location || ""} onChange={(event) => updateField("location", event.target.value)} className="h-12 rounded-2xl" />
            </label>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Avatar URL</span>
              <Input value={form.avatar_url || ""} onChange={(event) => updateField("avatar_url", event.target.value)} className="h-12 rounded-2xl" />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">CV URL</span>
              <Input value={form.cv_url || ""} onChange={(event) => updateField("cv_url", event.target.value)} className="h-12 rounded-2xl" />
            </label>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Github</span>
              <Input value={form.github_url || ""} onChange={(event) => updateField("github_url", event.target.value)} className="h-12 rounded-2xl" />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">LinkedIn</span>
              <Input value={form.linkedin_url || ""} onChange={(event) => updateField("linkedin_url", event.target.value)} className="h-12 rounded-2xl" />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Instagram</span>
              <Input value={form.instagram_url || ""} onChange={(event) => updateField("instagram_url", event.target.value)} className="h-12 rounded-2xl" />
            </label>
          </div>

          <Button disabled={loading} className="mt-6 rounded-full bg-slate-950 px-6 font-bold text-white hover:bg-slate-800">
            <Save size={17} className="mr-2" /> {loading ? "Menyimpan..." : "Simpan Profil"}
          </Button>
        </section>
      </form>
    </div>
  );
}
