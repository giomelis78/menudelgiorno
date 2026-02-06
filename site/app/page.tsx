"use client";

import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    setStatus("loading");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      event.currentTarget.reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="text-lg font-semibold">menudelgiorno.it</div>
        <a
          href="#contatti"
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Prenota una demo
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="grid gap-10 py-16 md:grid-cols-[1.1fr,0.9fr] md:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">
              Automazioni per ristoratori italiani
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Il menù del giorno sempre online, pronto da condividere ovunque.
            </h1>
            <p className="text-lg text-zinc-600">
              menudelgiorno.it sincronizza il tuo foglio con sito, WhatsApp e
              Instagram: aggiorni il menù una sola volta e lui si pubblica da
              solo, ogni mattina.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contatti"
                className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Richiedi una demo
              </a>
              <a
                href="#benefici"
                className="rounded-full border border-zinc-200 px-6 py-3 text-sm font-medium hover:bg-zinc-50"
              >
                Scopri i benefici
              </a>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
              <span className="rounded-full border border-zinc-200 px-3 py-1">
                Setup in 48 ore
              </span>
              <span className="rounded-full border border-zinc-200 px-3 py-1">
                Integrato con Google Sheets
              </span>
              <span className="rounded-full border border-zinc-200 px-3 py-1">
                Supporto dedicato
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold">Menù del giorno</div>
              <div className="mt-4 space-y-3 text-sm text-zinc-700">
                <div className="flex items-center justify-between">
                  <span>🍝 Lasagne della casa</span>
                  <span className="text-zinc-500">€ 10</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🥩 Tagliata di manzo</span>
                  <span className="text-zinc-500">€ 16</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🍮 Tiramisù artigianale</span>
                  <span className="text-zinc-500">€ 6</span>
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600">
                Dal tuo Sheet a tutti i canali: un solo aggiornamento, zero
                stress.
              </div>
            </div>
          </div>
        </section>

        <section id="benefici" className="py-12">
          <h2 className="text-2xl font-semibold tracking-tight">
            Benefici immediati per il tuo ristorante
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">Risparmi tempo ogni giorno</div>
              <p className="mt-2 text-sm text-zinc-600">
                Niente più copie manuali su social e chat: aggiorni una volta e
                basta.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">Più clienti informati</div>
              <p className="mt-2 text-sm text-zinc-600">
                Menù sempre online significa meno chiamate e più prenotazioni.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">Comunicazione coerente</div>
              <p className="mt-2 text-sm text-zinc-600">
                Sito, WhatsApp e Instagram mostrano gli stessi piatti in tempo
                reale.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-semibold tracking-tight">Casi d’uso</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-xs font-semibold uppercase text-zinc-400">
                Sheet → Sito
              </div>
              <p className="mt-2 text-sm text-zinc-600">
                Il menù pubblicato sul sito si aggiorna da solo ogni mattina.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-xs font-semibold uppercase text-zinc-400">
                Sheet → WhatsApp
              </div>
              <p className="mt-2 text-sm text-zinc-600">
                Invia il menù alla tua lista broadcast con un click.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-xs font-semibold uppercase text-zinc-400">
                Sheet → Instagram
              </div>
              <p className="mt-2 text-sm text-zinc-600">
                Post o storie pronte in automatico con i piatti del giorno.
              </p>
            </div>
          </div>
        </section>

        <section id="contatti" className="py-14">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              Vuoi vedere menudelgiorno.it in azione?
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Raccontaci il tuo ristorante: ti rispondiamo con una demo dedicata.
            </p>

            <form className="mt-6 grid gap-3 md:grid-cols-3" onSubmit={handleSubmit}>
              <input
                required
                name="name"
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-zinc-200"
                placeholder="Nome e ristorante"
              />
              <input
                required
                type="email"
                name="email"
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-zinc-200"
                placeholder="Email"
              />
              <button
                type="submit"
                className="rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Invio..." : "Richiedi demo"}
              </button>
              <textarea
                name="message"
                className="md:col-span-3 h-24 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-zinc-200"
                placeholder="Che tipo di menù aggiorni e quante volte a settimana?"
              />
            </form>

            {status === "success" && (
              <p className="mt-4 text-sm font-medium text-emerald-600">
                Richiesta inviata
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 text-sm font-medium text-red-600">
                Qualcosa è andato storto, riprova.
              </p>
            )}
          </div>
        </section>

        <footer className="py-10 text-sm text-zinc-500">
          © {new Date().getFullYear()} menudelgiorno.it — Automazioni per
          ristoratori
        </footer>
      </main>
    </div>
  );
}
