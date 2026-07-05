import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";

export default function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.login({ user, password });
      localStorage.setItem("token", response.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal. Cek kembali username dan password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#f7f8fb] px-6 py-10 text-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.16),transparent_32%),radial-gradient(circle_at_80%_80%,rgba(14,165,233,0.12),transparent_28%),linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:auto,auto,48px_48px,48px_48px]" />

      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        className="relative grid w-full max-w-5xl overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/80 shadow-[0_30px_100px_rgba(15,23,42,0.14)] backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="relative hidden min-h-[620px] overflow-hidden bg-slate-950 p-8 text-white lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.35),transparent_36%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.28),transparent_30%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
              <Sparkles size={14} /> Admin mode
            </div>

            <div className="space-y-5">
              <div className="grid h-16 w-16 place-items-center rounded-[1.5rem] bg-white text-slate-950 shadow-2xl">
                <ShieldCheck size={30} />
              </div>
              <h1 className="text-5xl font-black tracking-[-0.06em]">Kelola konten tanpa buka kode.</h1>
              <p className="max-w-sm text-base leading-7 text-slate-300">
                Login ini terhubung ke backend Express dan database MySQL. Tidak lagi cuma form yang tersenyum lalu tidak melakukan apa-apa.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 lg:p-14">
          <div className="mb-10 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white">
              <LockKeyhole size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Masuk Admin</h2>
              <p className="text-sm text-slate-500">Gunakan akun dari tabel users.</p>
            </div>
          </div>

          {error && <div className="mb-5 rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</div>}

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="user" className="text-slate-700">Username</Label>
              <Input
                id="user"
                value={user}
                onChange={(event) => setUser(event.target.value)}
                placeholder="admin"
                required
                className="h-12 rounded-2xl border-slate-200 bg-white px-4 text-slate-950"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
                className="h-12 rounded-2xl border-slate-200 bg-white px-4 text-slate-950"
              />
            </div>

            <Button disabled={loading} className="h-14 w-full rounded-full bg-slate-950 text-base font-bold text-white shadow-xl shadow-slate-900/20 hover:bg-slate-800">
              {loading ? "Memproses..." : "Masuk Dashboard"} <ArrowRight size={18} className="ml-2" />
            </Button>
          </form>

          <div className="mt-8 rounded-2xl bg-slate-100 p-4 text-sm text-slate-600">
            Default awal setelah import SQL: <span className="font-bold text-slate-950">admin</span> / <span className="font-bold text-slate-950">admin123</span>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
