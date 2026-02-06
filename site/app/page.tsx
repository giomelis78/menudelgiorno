export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Header */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <div className="text-lg font-semibold">menudelgiorno.it</div>
        <a
          href="#demo"
          className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Richiedi una demo
        </a>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-5xl px-6">
        <section className="grid gap-10 py-16 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Il menù del giorno, sempre aggiornato.
              <span className="block text-zinc-600">Senza sbatti.</span>
            </h1>

            <p className="text-lg text-zinc-600">
              Una soluzione basata su automazioni n8n per ristoratori: pubblichi il menù
              una volta, e lui si aggiorna dove serve (sito, social, messaggistica).
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#demo"
                className="rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Richiedi una demo
              </a>
              <a
                href="#come-funziona"
                className="rounded-xl border border-zinc-200 px-5 py-3 text-sm font-medium hover:bg-zinc-50"
              >
                Come funziona
              </a>
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
              <span className="rounded-full border border-zinc-200 px-3 py-1">
                Pensato per ristoratori
              </span>
              <span className="rounded-full border border-zinc-200 px-3 py-1">
                Automazioni n8n
              </span>
              <span className="rounded-full border border-zinc-200 px-3 py-1">
                Setup rapido
              </span>
            </div>
          </div>

          {/* Mock card */}
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold">Esempio menù di oggi</div>
              <div className="mt-3 space-y-2 text-sm text-zinc-700">
                <div className="flex items-center justify-between">
                  <span>🍝 Pasta del giorno</span>
                  <span className="text-zinc-500">€ 9</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🥗 Insalata mista</span>
                  <span className="text-zinc-500">€ 7</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🐟 Piatto speciale</span>
                  <span className="text-zinc-500">€ 14</span>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600">
                “Aggiorna automaticamente: Google Sheet → sito → WhatsApp → Instagram”
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold tracking-tight">Perché ti conviene</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">Meno tempo al PC</div>
              <p className="mt-2 text-sm text-zinc-600">
                Niente copia/incolla ogni giorno su mille canali.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">Più clienti informati</div>
              <p className="mt-2 text-sm text-zinc-600">
                Menù sempre aggiornato = meno domande e più prenotazioni.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">Automazioni su misura</div>
              <p className="mt-2 text-sm text-zinc-600">
                Si adatta al tuo flusso: Sheet, form, gestionale, ecc.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="come-funziona" className="py-10">
          <h2 className="text-2xl font-semibold tracking-tight">Come funziona</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            <li className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-xs text-zinc-500">STEP 1</div>
              <div className="mt-1 text-sm font-semibold">Inserisci il menù</div>
              <p className="mt-2 text-sm text-zinc-600">
                In un formato semplice: Google Sheet o un form.
              </p>
            </li>
            <li className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-xs text-zinc-500">STEP 2</div>
              <div className="mt-1 text-sm font-semibold">n8n automatizza</div>
              <p className="mt-2 text-sm text-zinc-600">
                L’automazione prende i dati e li prepara per i canali.
              </p>
            </li>
            <li className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-xs text-zinc-500">STEP 3</div>
              <div className="mt-1 text-sm font-semibold">Pubblicazione</div>
              <p className="mt-2 text-sm text-zinc-600">
                Sito, social o messaggi: tutto aggiornato in automatico.
              </p>
            </li>
          </ol>
        </section>

        {/* CTA + simple form (placeholder) */}
        <section id="demo" className="py-14">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              Vuoi vederlo in azione?
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Lascia i tuoi contatti: ti scrivo e ti faccio vedere la demo.
            </p>

            <form className="mt-6 grid gap-3 md:grid-cols-3">
              <input
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-zinc-200"
                placeholder="Nome ristorante"
              />
              <input
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-zinc-200"
                placeholder="Email"
              />
              <button
                type="button"
                className="rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Richiedi demo
              </button>
            </form>

            <p className="mt-3 text-xs text-zinc-500">
              (Poi lo colleghiamo al webhook n8n: qui è ancora “finto”.)
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-10">
          <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-6 grid gap-4">
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">
                Serve saper programmare?
              </div>
              <p className="mt-2 text-sm text-zinc-600">
                No. La soluzione è pensata per essere configurata in modo guidato.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">
                Posso collegare WhatsApp/Instagram?
              </div>
              <p className="mt-2 text-sm text-zinc-600">
                Dipende dal canale e dalle integrazioni disponibili: l’obiettivo è
                automatizzare il più possibile, in modo sicuro.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-5">
              <div className="text-sm font-semibold">
                Quanto tempo serve per partire?
              </div>
              <p className="mt-2 text-sm text-zinc-600">
                Se hai già il flusso del menù, si può partire rapidamente.
              </p>
            </div>
          </div>
        </section>

        <footer className="py-10 text-sm text-zinc-500">
          © {new Date().getFullYear()} menudelgiorno.it — Automazioni per ristoratori
        </footer>
      </main>
    </div>
  );
}
