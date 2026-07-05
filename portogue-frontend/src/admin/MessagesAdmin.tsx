import { useEffect, useMemo, useState } from "react";
import { Archive, CheckCheck, MailOpen, RefreshCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, type MessageData } from "@/lib/api";

export default function MessagesAdmin() {
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const filteredMessages = useMemo(() => {
    const keyword = query.toLowerCase();
    return messages.filter((message) =>
      [message.name, message.email, message.subject, message.message].some((value) => value.toLowerCase().includes(keyword))
    );
  }, [messages, query]);

  const loadMessages = async () => {
    setError("");
    try {
      const response = await api.getMessages();
      setMessages(response.messages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat pesan.");
    }
  };

  useEffect(() => {
    void loadMessages();
  }, []);

  const mark = async (id: number, status: MessageData["status"]) => {
    try {
      await api.markMessage(id, status);
      await loadMessages();
      setSuccess("Status pesan diperbarui.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status gagal diperbarui.");
    }
  };

  const remove = async (message: MessageData) => {
    const confirmed = window.confirm(`Hapus pesan dari ${message.name}?`);
    if (!confirmed) return;

    try {
      await api.deleteMessage(message.id);
      await loadMessages();
      setSuccess("Pesan berhasil dihapus.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Pesan gagal dihapus.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.25em] text-indigo-600">Inbox</p>
          <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] text-slate-950">Pesan Kontak</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Semua pesan dari landing page tersimpan di tabel messages.</p>
        </div>
        <Button onClick={() => void loadMessages()} variant="ghost" className="rounded-full border border-slate-200 bg-white px-5 font-bold text-slate-700">
          <RefreshCcw size={17} className="mr-2" /> Refresh
        </Button>
      </div>

      {(error || success) && (
        <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${error ? "border border-rose-100 bg-rose-50 text-rose-700" : "border border-emerald-100 bg-emerald-50 text-emerald-700"}`}>
          {error || success}
        </div>
      )}

      <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-black text-slate-950">Daftar Pesan</h2>
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari pesan..." className="h-11 rounded-full md:max-w-sm" />
        </div>

        <div className="mt-5 space-y-4">
          {filteredMessages.length === 0 && <p className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">Belum ada pesan.</p>}
          {filteredMessages.map((message) => (
            <article key={message.id} className="rounded-[1.25rem] border border-slate-100 bg-slate-50 p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-black text-slate-950">{message.subject}</h3>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500">{message.status}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{message.name} · {message.email}</p>
                  <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600">{message.message}</p>
                  <p className="mt-4 text-xs text-slate-400">{message.created_at}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => void mark(message.id, "read")} variant="ghost" className="rounded-full border border-slate-200 bg-white font-bold text-slate-700">
                    <CheckCheck size={16} className="mr-2" /> Read
                  </Button>
                  <Button onClick={() => void mark(message.id, "archived")} variant="ghost" className="rounded-full border border-slate-200 bg-white font-bold text-slate-700">
                    <Archive size={16} className="mr-2" /> Arsip
                  </Button>
                  <Button onClick={() => void mark(message.id, "unread")} variant="ghost" className="rounded-full border border-slate-200 bg-white font-bold text-slate-700">
                    <MailOpen size={16} className="mr-2" /> Unread
                  </Button>
                  <Button onClick={() => void remove(message)} variant="ghost" className="rounded-full border border-rose-100 bg-white font-bold text-rose-600 hover:bg-rose-50">
                    <Trash2 size={16} className="mr-2" /> Hapus
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
