"use client";

import { useState } from 'react';
import { Send, Smile, Meh, Frown, CheckCircle2, ShieldCheck, Zap, Ghost, Loader2 } from 'lucide-react';
import { sendFeedbackAction } from '@/app/actions';

export default function Home() {
  const [rating, setRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("General");
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!rating || !message) return;

    setLoading(true);

    try {
      const result = await sendFeedbackAction({
        rating,
        message,
        category,
      });

      if (result.success) {
        setIsSent(true);
        setMessage("");
        setRating(null);
      } else {
        alert("Hubo un error: " + result.error);
      }
    } catch (error) {
      alert("Error crítico al enviar el formulario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-400 selection:bg-blue-500/30 selection:text-blue-200 flex flex-col items-center justify-center relative overflow-hidden">

      <div className="bg-grid-pattern fixed inset-0 pointer-events-none" />

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-700/10 rounded-full blur-[120px] pointer-events-none" />

      <main className="relative z-10 w-full max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-blue-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            Encriptado & 100% Anónimo
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            Tu Voz Importa <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-violet-500">
              Tu Identidad No
            </span>
          </h1>

          <p className="text-lg text-zinc-500 max-w-lg mx-auto lg:mx-0">
            Ayúdanos a mejorar compartiendo tus ideas o reportando errores. Tu feedback llega directo al panel de control de forma privada.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
              <Zap className="w-5 h-5 text-yellow-500 shrink-0" />
              <div className="text-left">
                <h3 className="text-zinc-200 text-sm font-semibold">Instantáneo</h3>
                <p className="text-xs text-zinc-500">Notificación inmediata al equipo.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
              <Ghost className="w-5 h-5 text-blue-500 shrink-0" />
              <div className="text-left">
                <h3 className="text-zinc-200 text-sm font-semibold">Privado</h3>
                <p className="text-xs text-zinc-500">Cero rastreo de datos personales.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-violet-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>

          <div className="relative bg-zinc-950 border border-zinc-800 p-8 rounded-3xl shadow-2xl overflow-hidden">
            {isSent ? (
              <SuccessState onReset={() => setIsSent(false)} />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-zinc-300 mb-4 block italic">¿Cuál es tu mood hoy?</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: Frown, val: 1, label: "Malo", color: "hover:bg-red-500/10 hover:border-red-500/50" },
                      { icon: Meh, val: 2, label: "Ok", color: "hover:bg-yellow-500/10 hover:border-yellow-500/50" },
                      { icon: Smile, val: 3, label: "Top", color: "hover:bg-green-500/10 hover:border-green-500/50" },
                    ].map((m) => (
                      <button
                        key={m.val}
                        type="button"
                        disabled={loading}
                        onClick={() => setRating(m.val)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-300 ${rating === m.val
                            ? 'bg-blue-600/10 border-blue-500 text-blue-400 scale-105'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-500 ' + m.color
                          }`}
                      >
                        <m.icon className="w-7 h-7" />
                        <span className="text-[10px] uppercase tracking-widest font-bold">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-zinc-300">Cuéntanos los detalles</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="bg-transparent text-xs text-blue-400 outline-none cursor-pointer border-none focus:ring-0"
                    >
                      <option value="General">General</option>
                      <option value="Error/Bug">Error/Bug</option>
                      <option value="Sugerencia">Sugerencia</option>
                    </select>
                  </div>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={loading}
                    placeholder="El producto sería mejor si..."
                    className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!rating || !message || loading}
                  className="w-full py-4 bg-zinc-100 hover:bg-white text-black font-bold rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar Feedback
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <footer className="absolute bottom-8 text-zinc-600 text-xs tracking-widest uppercase">
        Powered by YourAnonymousVoice &copy; 2026
      </footer>
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="py-12 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.1)]">
        <CheckCircle2 className="w-10 h-10 text-green-500" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">¡Recibido!</h2>
      <p className="text-zinc-500 mb-8 max-w-250px">Gracias por ayudarnos a mejorar de forma anónima.</p>
      <button
        onClick={onReset}
        className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
      >
        Enviar otro comentario
      </button>
    </div>
  );
}