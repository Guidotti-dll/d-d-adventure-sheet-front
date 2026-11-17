"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CalendarIcon, GearIcon, PeopleIcon, SwordsIcon } from "@/components/icons";
import { campaignsService, type Campaign, type CampaignStatus } from "@/services/campaignService";

const statusLabels: Record<CampaignStatus, string> = {
  PLANNING: "A definir",
  ONGOING: "Em andamento",
  PAUSED: "Pausada",
  COMPLETED: "Concluída",
  CANCELLED: "Cancelada",
};

const visibilityLabels: Record<NonNullable<Campaign["visibility"]>, string> = {
  ACTIVE: "Pública",
  INACTIVE: "Privada",
  DELETED: "Excluída",
};

const tabs = ["Visão geral", "Jogadores", "Sessões", "Configurações"] as const;

export default function CampaignDetailsPage() {
  const params = useParams<{ id: string }>();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Visão geral");

  useEffect(() => {
    if (!params.id) return;
    setLoading(true);
    campaignsService
      .find(params.id)
      .then(setCampaign)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return <main className="min-h-dvh px-6 pb-8 pt-7 text-slate-400 sm:px-10 sm:pt-10">Carregando campanha...</main>;
  }

  if (error || !campaign) {
    return <main className="min-h-dvh px-6 pb-8 pt-7 sm:px-10 sm:pt-10"><Link href="/dashboard/campaigns" className="text-slate-300 hover:text-white">‹ Voltar para campanhas</Link><p className="mt-10 text-sm text-red-300">Não foi possível carregar os dados desta campanha.</p></main>;
  }

  const status = statusLabels[campaign.status];
  const visibility = campaign.visibility ? visibilityLabels[campaign.visibility] : "Não informado";

  return <main className="min-h-dvh px-6 pb-8 pt-7 sm:px-10 sm:pt-10">
    <header className="flex items-center justify-between"><Link href="/dashboard/campaigns" className="text-4xl leading-none text-slate-300 hover:text-white" aria-label="Voltar">‹</Link><button type="button" className="flex h-11 w-14 items-center justify-center rounded-lg border border-slate-500 text-xl tracking-[0.2em] text-slate-300" aria-label="Mais opções">•••</button></header>
    <h1 className="mt-8 text-3xl font-medium tracking-tight sm:text-4xl">Gerenciar campanha</h1>
    <section className="mt-7 rounded-xl border border-slate-500/80 bg-[#172938]/45 p-5 sm:flex sm:items-center sm:gap-7 sm:p-6">
      <div className="campaign-cover cover-1 flex h-44 w-full shrink-0 items-end justify-end rounded-xl border border-slate-500 sm:h-52 sm:w-52"><div className="m-3 rounded-full border border-slate-400/70 p-2 text-slate-300"><SwordsIcon /></div></div>
      <div className="mt-5 min-w-0 sm:mt-0"><h2 className="break-words text-2xl font-medium sm:text-3xl">{campaign.name}</h2><span className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-500 px-3 py-1.5 text-sm text-slate-300"><span className="h-2.5 w-2.5 rounded-full bg-slate-400" />{status}</span><p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">{campaign.description || "Nenhuma descrição adicionada."}</p></div>
    </section>
    <nav className="mt-5 grid grid-cols-4 border-b border-slate-600" aria-label="Abas da campanha">{tabs.map((item) => <button key={item} type="button" onClick={() => setTab(item)} className={`relative flex items-center justify-center gap-2 px-1 pb-3 text-sm ${tab === item ? "text-white" : "text-slate-400"}`}>{item === "Visão geral" ? <SwordsIcon /> : item === "Jogadores" ? <PeopleIcon /> : item === "Sessões" ? <CalendarIcon /> : <GearIcon />}{item}{tab === item && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[#f05245]" />}</button>)}</nav>
    {tab === "Visão geral" ? <Overview campaign={campaign} visibility={visibility} /> : <div className="mt-5 rounded-xl border border-slate-500/80 p-8 text-center text-slate-400">A API ainda não retornou dados de {tab.toLowerCase()} para esta campanha.</div>}
  </main>;
}

function Overview({ campaign, visibility }: { campaign: Campaign; visibility: string }) {
  return <section className="mt-5 grid gap-4 sm:grid-cols-2">
    <InfoCard label="Cenário" value={campaign.setting || "Não informado"} />
    <InfoCard label="Visibilidade" value={visibility} />
    <InfoCard label="Início da campanha" value={formatDate(campaign.startedAt)} />
    <InfoCard label="Última atualização" value={formatDate(campaign.updatedAt)} />
    <InfoCard label="Criada em" value={formatDate(campaign.createdAt)} />
    <InfoCard label="ID da campanha" value={campaign.id} />
  </section>;
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return <article className="rounded-xl border border-slate-500/80 bg-[#172938]/35 p-5"><p className="text-sm text-slate-400">{label}</p><p className="mt-3 break-words text-lg text-slate-100">{value}</p></article>;
}

function formatDate(value?: string) {
  if (!value) return "Não informado";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Não informado";
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeStyle: "short" }).format(date);
}
