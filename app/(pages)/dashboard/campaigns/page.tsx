"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  campaignsService,
  type Campaign,
  type CampaignStatus,
} from "@/services/campaignService";

const previewCampaigns: Campaign[] = [
  {
    id: "strahd",
    name: "A Maldição de Strahd",
    status: "ONGOING",
    description: "Uma névoa densa cobre o caminho...",
    startedAt: "2025-09-20",
  },
  {
    id: "minas",
    name: "Minas Perdidas de Phandelver",
    status: "ONGOING",
    description: "A trilha para Phandalin começa aqui.",
    startedAt: "2025-09-21",
  },
  {
    id: "cidadela",
    name: "A Cidadela Sem Sol",
    status: "PAUSED",
    description: "Uma antiga cidadela guarda seus segredos.",
    startedAt: "2025-09-01",
  },
];

const statusLabels: Record<CampaignStatus, string> = {
  PLANNING: "A definir",
  ONGOING: "Em andamento",
  PAUSED: "Pausada",
  COMPLETED: "Concluída",
  CANCELLED: "Cancelada",
};
const statusColors: Record<CampaignStatus, string> = {
  PLANNING: "border-slate-400 text-slate-300",
  ONGOING: "border-emerald-400 text-emerald-300",
  PAUSED: "border-slate-400 text-slate-300",
  COMPLETED: "border-cyan-300 text-cyan-200",
  CANCELLED: "border-red-300 text-red-200",
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(previewCampaigns);
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "ALL">(
    "ALL",
  );

  useEffect(() => {
    let active = true;
    campaignsService
      .list()
      .then((result) => {
        if (active && result.length > 0) setCampaigns(result);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const filteredCampaigns = useMemo(
    () =>
      campaigns.filter(
        (campaign) =>
          campaign.name.toLowerCase().includes(search.toLowerCase()) &&
          (statusFilter === "ALL" || campaign.status === statusFilter),
      ),
    [campaigns, search, statusFilter],
  );

  return (
    <div className="campaign-shell min-h-dvh pb-24 text-slate-100 sm:pb-8">
      <div className="mx-auto w-full max-w-5xl px-6 pt-8 sm:px-10 sm:pt-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400 sm:hidden">
              Adventure sheet
            </p>
            <h1 className="text-[25px] font-extrabold tracking-tight sm:text-3xl">
              Campanhas
            </h1>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-[#f05245] px-3.5 py-2 text-sm font-bold shadow-lg shadow-red-950/20 transition hover:bg-[#ff6254]"
            aria-label="Criar nova campanha"
          >
            <PlusIcon /> Nova
          </button>
        </header>
        <section className="mt-5 flex gap-3" aria-label="Busca e filtros">
          <label className="relative block flex-1">
            <SearchIcon />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar campanha..."
              className="h-10 w-full rounded-lg border border-slate-500/80 bg-[#1d2b39] pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-slate-300 focus:ring-1 focus:ring-slate-300"
            />
          </label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-500/80 bg-[#1d2b39] text-slate-300 transition hover:border-slate-300"
              aria-label="Filtrar campanhas"
              aria-expanded={filterOpen}
            >
              <FilterIcon />
            </button>
            {filterOpen && (
              <div className="absolute right-0 top-12 z-10 w-44 rounded-lg border border-slate-600 bg-[#1d2b39] p-1.5 shadow-xl">
                {(
                  ["ALL", "ONGOING", "PAUSED", "PLANNING", "COMPLETED"] as const
                ).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => {
                      setStatusFilter(status);
                      setFilterOpen(false);
                    }}
                    className="block w-full rounded px-3 py-2 text-left text-xs text-slate-200 hover:bg-slate-700"
                  >
                    {status === "ALL" ? "Todas" : statusLabels[status]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
        <main className="mt-4 space-y-4">
          {filteredCampaigns.map((campaign, index) => (
            <CampaignCard campaign={campaign} index={index} key={campaign.id} />
          ))}
          {filteredCampaigns.length === 0 && (
            <div className="rounded-xl border border-slate-600 bg-[#243544] px-5 py-12 text-center text-sm text-slate-400">
              Nenhuma campanha encontrada.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function CampaignCard({
  campaign,
  index,
}: {
  campaign: Campaign;
  index: number;
}) {
  const progress =
    campaign.status === "COMPLETED"
      ? 100
      : campaign.status === "PAUSED"
        ? 24
        : index === 0
          ? 64
          : index === 1
            ? 44
            : 24;
  const date = campaign.startedAt
    ? new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" })
        .format(new Date(campaign.startedAt))
        .replace(".", "")
    : "A definir";
  return (
    <Link
      href={`/dashboard/campaigns/${campaign.id}`}
      className="group block rounded-xl border border-slate-500/80 bg-[#243544] p-2 transition hover:border-slate-300"
    >
      <div className="flex items-center gap-3">
        <div
          className={`campaign-cover cover-${index % 3} h-16 w-16 shrink-0 rounded-lg`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 py-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="truncate text-[15px] font-bold text-slate-100">
              {campaign.name}
            </h2>
            <span
              className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-medium ${statusColors[campaign.status]}`}
            >
              {statusLabels[campaign.status]}
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs text-slate-400">
            {campaign.description || "Nenhuma descrição adicionada."}
          </p>
          <div className="mt-1 flex items-center gap-2 text-xs">
            <span className="text-slate-400">
              {campaign.status === "PLANNING" ? "0" : index + 3} jogadores
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400">{date}</span>
          </div>
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[#182530]">
            <div
              className="h-full rounded-full bg-[#f05245]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

const iconProps = {
  width: 21,
  height: 21,
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
function PlusIcon() {
  return (
    <svg {...iconProps} width="15" height="15">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg
      {...iconProps}
      className="absolute left-3 top-2.5 h-4 w-4 text-slate-500"
    >
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4 4" />
    </svg>
  );
}
function FilterIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 6h16M7 12h10M10 18h4" />
      <circle cx="8" cy="6" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
