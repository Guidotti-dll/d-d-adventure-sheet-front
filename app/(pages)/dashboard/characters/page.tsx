"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BookIcon, FilterIcon, ImageIcon, LevelIcon, PlusIcon, SearchIcon, SwordsIcon, UserIcon } from "@/components/icons";

type Character = {
  name: string;
  player: string;
  race: string;
  className: string;
  level: number;
  campaign: string;
  status: "Ativo" | "Pausado";
};

const characters: Character[] = [
  { name: "Aric Torval", player: "Lucas", race: "Humano", className: "Guerreiro", level: 5, campaign: "A Mina Perdida", status: "Ativo" },
  { name: "Lyria Moonwhisper", player: "Mariana", race: "Elfa", className: "Feiticeira", level: 3, campaign: "A Mina Perdida", status: "Ativo" },
  { name: "Thorin Pedraforte", player: "Pedro", race: "Anão", className: "Clérigo", level: 4, campaign: "Ecos do Dragão", status: "Pausado" },
  { name: "Kael Stormborn", player: "Felipe", race: "Meio-elfo", className: "Ladino", level: 2, campaign: "Ecos do Dragão", status: "Ativo" },
];

export default function CharactersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"Todos" | "Ativos" | "Pausados">("Todos");
  const filtered = useMemo(() => characters.filter((character) => {
    const query = search.toLowerCase();
    return (!query || `${character.name} ${character.player} ${character.className}`.toLowerCase().includes(query)) &&
      (filter === "Todos" || (filter === "Ativos" ? character.status === "Ativo" : character.status === "Pausado"));
  }), [search, filter]);

  return (
    <main className="mx-auto min-h-dvh w-full max-w-5xl px-6 pt-8 sm:px-10 sm:pt-10">
      <header><h1 className="text-[25px] font-extrabold tracking-tight sm:text-3xl">Personagens</h1></header>
      <section className="mt-4 flex gap-2" aria-label="Busca e filtros">
        <label className="relative block flex-1">
          <SearchIcon />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar personagem..." className="h-11 w-full rounded-lg border border-slate-500/80 bg-[#1d2b39] pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-slate-300" />
        </label>
        <div className="relative">
          <button type="button" onClick={() => setFilter(filter === "Todos" ? "Ativos" : filter === "Ativos" ? "Pausados" : "Todos")} className="flex h-11 items-center gap-2 rounded-lg border border-slate-500/80 bg-[#1d2b39] px-3 text-sm text-slate-200"><FilterIcon /><span className="hidden sm:inline">{filter === "Todos" ? "Filtrar" : filter}</span></button>
        </div>
      </section>
      <Link href="/dashboard/characters/new" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-lg bg-[#f04f43] text-sm font-bold transition hover:bg-[#ff6254]"><PlusIcon /> Novo personagem</Link>
      <section className="mt-5 space-y-3" aria-label="Personagens cadastrados">
        {filtered.map((character) => <CharacterCard character={character} key={character.name} />)}
        {filtered.length === 0 && <EmptyState />}
      </section>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">Exemplo · estado vazio</p>
      <EmptyState />
    </main>
  );
}

function CharacterCard({ character }: { character: Character }) {
  return <article className="rounded-xl border border-slate-500/80 bg-[#1d2b39] p-3">
    <div className="flex gap-3"><div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-500 bg-[#182631] text-slate-400"><ImageIcon /></div><div className="min-w-0 flex-1"><h2 className="truncate text-[15px] font-bold">{character.name}</h2><p className="text-xs text-slate-400">Jogador: {character.player}</p><p className={`mt-0.5 text-[11px] ${character.status === "Ativo" ? "text-emerald-400" : "text-slate-400"}`}><span className="mr-1">●</span>{character.status}</p></div></div>
    <div className="mt-2 grid grid-cols-2 gap-y-2 text-xs text-slate-400 sm:grid-cols-3"><span><UserIcon />{character.race}</span><span><SwordsIcon />{character.className}</span><span><LevelIcon />Nível {character.level}</span><span className="col-span-2 sm:col-span-3"><BookIcon />Campanha: {character.campaign}</span></div>
  </article>;
}

function EmptyState() { return <article className="rounded-xl border border-slate-500/80 bg-[#1d2b39] px-5 py-6 text-center"><UserIcon large /><h2 className="mt-3 text-lg font-bold">Nenhum personagem</h2><p className="mt-2 text-sm leading-5 text-slate-400">Crie seu primeiro personagem para começar sua aventura!</p><Link href="/dashboard/characters/new" className="mt-4 flex h-12 items-center justify-center gap-2 rounded-lg bg-[#f04f43] text-sm font-bold"><PlusIcon /> Novo personagem</Link></article>; }

/* const iconProps = { width: 18, height: 18, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
function SearchIcon() { return <svg {...iconProps} className="absolute left-3 top-3 h-4 w-4 text-slate-500"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></svg>; }
function FilterIcon() { return <svg {...iconProps}><path d="M4 6h16M7 12h10M10 18h4" /><circle cx="8" cy="6" r="1.5" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none" /><circle cx="12" cy="18" r="1.5" fill="currentColor" stroke="none" /></svg>; }
function PlusIcon() { return <svg {...iconProps}><circle cx="12" cy="12" r="8.5" /><path d="M12 8v8M8 12h8" /></svg>; }
function ImageIcon() { return <svg {...iconProps} width="25" height="25"><rect x="4" y="4" width="16" height="16" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="m5 17 4-4 3 3 2-2 5 4" /></svg>; }
function UserIcon({ large = false }: { large?: boolean }) { return <svg {...iconProps} className={large ? "mx-auto h-9 w-9 text-slate-500" : "mr-1 inline-block align-text-bottom"}><circle cx="12" cy="8" r="3.5" /><path d="M4.5 20c.8-3.3 3.3-5 7.5-5s6.7 1.7 7.5 5" /></svg>; }
function SwordsIcon() { return <svg {...iconProps} className="mr-1 inline-block align-text-bottom"><path d="m5 5 14 14M19 5 5 19M7 7l3 3M17 7l-3 3" /></svg>; }
function LevelIcon() { return <svg {...iconProps} className="mr-1 inline-block align-text-bottom"><path d="M5 19V9M12 19V5M19 19v-7" /></svg>; }
function BookIcon() { return <svg {...iconProps} className="mr-1 inline-block align-text-bottom"><path d="M4 5.5c2.8-.8 5.2-.3 8 1.5v12c-2.8-1.8-5.2-2.3-8-1.5zM20 5.5c-2.8-.8-5.2-.3-8 1.5v12c2.8-1.8 5.2-2.3 8-1.5z" /></svg>; } */
