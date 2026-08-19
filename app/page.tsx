import ServiceWorkerClient from "./components/ServiceWorkerClient";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <ServiceWorkerClient />
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8">
        <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">
              Adventure Dashboard
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              D&D adventure progress
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Track campaign milestones, character resources, and notes in a
              streamlined PWA dashboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span className="rounded-full border border-cyan-500/35 bg-cyan-500/10 px-4 py-2">
              Installed PWA ready
            </span>
            <span className="rounded-full border border-slate-700/70 bg-slate-800 px-4 py-2">
              Standalone mode support
            </span>
          </div>
        </header>

        <main className="grid gap-6 xl:grid-cols-[260px_1fr]">
          <aside className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-slate-950/20">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-white">
                Quick actions
              </h2>
              <div className="grid gap-3">
                <button className="rounded-2xl bg-cyan-500/10 px-4 py-3 text-left text-sm text-cyan-100 transition hover:bg-cyan-500/20">
                  Add quest note
                </button>
                <button className="rounded-2xl bg-slate-800 px-4 py-3 text-left text-sm text-slate-100 transition hover:bg-slate-700/90">
                  Update character sheet
                </button>
                <button className="rounded-2xl bg-slate-800 px-4 py-3 text-left text-sm text-slate-100 transition hover:bg-slate-700/90">
                  Review session log
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950/60 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Campaign summary
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Current chapter:{" "}
                <strong className="text-white">The Forgotten Ruins</strong>
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Active players: <strong className="text-white">5</strong>
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Danger level: <strong className="text-cyan-300">High</strong>
              </p>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  label: "XP progress",
                  value: "84%",
                  detail: "Next milestone in 2 sessions",
                },
                {
                  label: "Party gold",
                  value: "1,420 gp",
                  detail: "Shared loot from last quest",
                },
                {
                  label: "Encumbrance",
                  value: "57%",
                  detail: "All characters within safe load",
                },
                {
                  label: "Next encounter",
                  value: "Wilderness ambush",
                  detail: "Prepare ranger and spellcasters",
                },
              ].map((card) => (
                <article
                  key={card.label}
                  className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-slate-950/10"
                >
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                    {card.label}
                  </p>
                  <p className="mt-4 text-3xl font-semibold text-white">
                    {card.value}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {card.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Adventure notes
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Key plot hooks, NPC reminders and session follow-up actions.
                  </p>
                </div>
                <button className="rounded-full bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                  New note
                </button>
              </div>
              <ul className="mt-6 space-y-4">
                {[
                  "Secure the relic from the ruined temple",
                  "Keep watch on the thieves guild contact",
                  "Prepare countermeasures for the dragon's lair",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-3xl bg-slate-950/90 p-4 text-sm text-slate-300 shadow-inner shadow-slate-950/20"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
