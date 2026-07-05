"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, type ProfileData } from "@/lib/api";
import { fallbackProfile } from "@/data/fallback";

export default function Contact() {
  const [profile, setProfile] = useState<ProfileData>(fallbackProfile);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    api.getProfile()
      .then((response) => response.profile && setProfile(response.profile))
      .catch(() => setProfile(fallbackProfile));
  }, []);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    try {
      await api.sendMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Pesan gagal dikirim.");
    }
  };

  const socialLinks = [
    { icon: Github, href: profile.github_url || "#", label: "Github" },
    { icon: Linkedin, href: profile.linkedin_url || "#", label: "LinkedIn" },
    { icon: Instagram, href: profile.instagram_url || "#", label: "Instagram" },
  ];

  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto grid max-w-6xl gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-indigo-600 shadow-sm">
              <MessageSquare size={15} /> Work inquiry
            </p>
            <h2 className="text-4xl font-black tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-6xl xl:text-7xl">Butuh website yang punya sistem, bukan cuma tampilan?</h2>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Kirim kebutuhan project, jenis website, fitur pengelolaan konten, dan alur data yang ingin dibuat. Pesan dari form ini akan langsung tersimpan ke MySQL melalui backend.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 rounded-[1.5rem] border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur-xl">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Email</p>
                <p className="font-bold text-slate-950">{profile.email}</p>
              </div>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((item) => (
                <motion.a
                  whileHover={{ y: -5 }}
                  href={item.href}
                  key={item.label}
                  aria-label={item.label}
                  className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-950 hover:text-white"
                >
                  <item.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
          className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_30px_100px_rgba(15,23,42,0.10)] backdrop-blur-2xl md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Nama</span>
              <Input value={form.name} onChange={(event) => updateField("name", event.target.value)} required placeholder="Nama kamu" className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Email</span>
              <Input value={form.email} onChange={(event) => updateField("email", event.target.value)} required type="email" placeholder="email@domain.com" className="h-12 rounded-2xl border-slate-200 bg-white" />
            </label>
          </div>

          <label className="mt-5 block space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Subjek</span>
            <Input value={form.subject} onChange={(event) => updateField("subject", event.target.value)} placeholder="Fullstack website project" className="h-12 rounded-2xl border-slate-200 bg-white" />
          </label>

          <label className="mt-5 block space-y-2">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Pesan</span>
            <Textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} required placeholder="Ceritakan kebutuhan website, fitur admin, database, dan deadline project..." className="min-h-40 resize-none rounded-2xl border-slate-200 bg-white" />
          </label>

          {status === "success" && <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">Pesan berhasil dikirim.</p>}
          {status === "error" && <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p>}

          <Button disabled={status === "loading"} className="mt-6 h-14 w-full rounded-full bg-slate-950 text-base font-bold text-white shadow-xl shadow-slate-900/20 hover:bg-slate-800">
            {status === "loading" ? "Mengirim..." : "Kirim Project Inquiry"} <Send size={18} className="ml-2" />
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
