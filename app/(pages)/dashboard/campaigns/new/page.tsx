"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import {
  ChevronIcon,
  LevelIcon,
  LinkIcon,
  MailIcon,
  NoteIcon,
  PeopleIcon,
  PenIcon,
  PlusIcon,
} from "@/components/icons";
import { authStore } from "@/lib/auth/authStore";
import { campaignsService } from "@/services/campaignService";
import FieldLabel from "@/components/ui/FieldLabel";

type CampaignFormValues = {
  name: string;
  level: string;
  description: string;
  email: string;
};

export default function NewCampaignPage() {
  const router = useRouter();
  const [emails, setEmails] = useState<string[]>([]);
  const [inviteMode, setInviteMode] = useState<"email" | "link">("email");
  const {
    control,
    register,
    handleSubmit,
    getValues,
    setValue,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<CampaignFormValues>({
    defaultValues: {
      name: "",
      level: "1",
      description: "",
      email: "",
    },
  });
  const description = useWatch({
    control,
    name: "description",
    defaultValue: "",
  });

  function addEmail() {
    const value = getValues("email").trim().toLowerCase();
    if (value && value.includes("@") && !emails.includes(value)) {
      setEmails((current) => [...current, value]);
      setValue("email", "");
    }
  }

  const submit: SubmitHandler<CampaignFormValues> = async (values) => {
    const user = authStore.getState().user;
    if (!values.name.trim() || !user) {
      setError("root", {
        message: "Informe o nome da campanha para continuar.",
      });
      return;
    }
    try {
      await campaignsService.create({
        dungeonMasterId: user.id,
        name: values.name.trim(),
        description: values.description.trim() || undefined,
        emails,
      });
      router.push("/dashboard/campaigns");
    } catch {
      setError("root", {
        message: "Não foi possível criar a campanha. Tente novamente.",
      });
    }
  };

  return (
    <main className="relative px-6 pb-10 pt-7 sm:px-10 sm:pt-10">
      <Link
        href="/dashboard/campaigns"
        className="absolute left-5 top-6 text-3xl leading-none text-slate-300 transition hover:text-white"
        aria-label="Voltar"
      >
        ‹
      </Link>
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 pl-12 sm:pl-0">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            Adventure sheet
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Criar campanha
          </h1>
          <p className="mt-2 max-w-lg text-sm text-slate-400">
            Comece uma nova aventura para você e seus jogadores.
          </p>
        </div>
        <form onSubmit={handleSubmit(submit)} className="space-y-6">
          <FieldLabel label="Nome da campanha" required>
            <div className="field-wrap">
              <PenIcon />
              <input
                {...register("name", { required: true })}
                placeholder="Ex.: As Minas Perdidas de Phandelver"
                className="field-input"
              />
            </div>
          </FieldLabel>
          <div className="grid gap-6 sm:grid-cols-[235px_1fr]">
            <FieldLabel label="Nível inicial">
              <div className="field-wrap">
                <LevelIcon />
                <select
                  {...register("level")}
                  className="field-input appearance-none"
                >
                  {Array.from({ length: 20 }, (_, index) => (
                    <option key={index + 1}>{index + 1}</option>
                  ))}
                </select>
                <ChevronIcon />
              </div>
            </FieldLabel>
            <FieldLabel label="Descrição">
              <div className="field-wrap items-start">
                <NoteIcon />
                <textarea
                  {...register("description", { maxLength: 500 })}
                  maxLength={500}
                  placeholder="Escreva uma breve descrição..."
                  className="field-input min-h-28 resize-none pt-3"
                />
                <span className="absolute bottom-3 right-3 text-xs text-slate-400">
                  {description.length} / 500
                </span>
              </div>
            </FieldLabel>
          </div>
          <section>
            <h2 className="text-lg font-medium">
              Convidar jogadores{" "}
              <span className="text-sm text-slate-400">(opcional)</span>
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Convide jogadores para participarem da sua campanha.
            </p>
            <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-lg border border-slate-500">
              <button
                type="button"
                onClick={() => setInviteMode("email")}
                className={`border-b-2 px-3 py-3 text-sm ${inviteMode === "email" ? "border-[#f05245] text-white" : "border-transparent text-slate-400"}`}
              >
                <MailIcon /> Convidar por e-mail
              </button>
              <button
                type="button"
                onClick={() => setInviteMode("link")}
                className={`border-b-2 px-3 py-3 text-sm ${inviteMode === "link" ? "border-[#f05245] text-white" : "border-transparent text-slate-400"}`}
              >
                <LinkIcon /> Compartilhar link
              </button>
            </div>
            {inviteMode === "email" ? (
              <div className="mt-3 flex overflow-hidden rounded-lg border border-slate-500">
                <div className="field-wrap flex-1 rounded-none border-0">
                  <MailIcon />
                  <input
                    {...register("email")}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addEmail();
                      }
                    }}
                    placeholder="Digite o e-mail do jogador..."
                    className="field-input"
                  />
                </div>
                <button
                  type="button"
                  onClick={addEmail}
                  className="border-l border-slate-500 px-5 text-sm text-white hover:bg-slate-700"
                >
                  Adicionar
                </button>
              </div>
            ) : (
              <div className="mt-3 rounded-lg border border-slate-500 px-4 py-3 text-sm text-slate-400">
                O link de convite será gerado após criar a campanha.
              </div>
            )}
            <h3 className="mt-5 text-sm font-medium">Jogadores convidados</h3>
            {emails.length ? (
              <ul className="mt-2 space-y-2">
                {emails.map((item) => (
                  <li key={item} className="text-sm text-slate-300">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 flex items-center gap-3 text-sm text-slate-400">
                <PeopleIcon /> Nenhum jogador convidado ainda.
              </p>
            )}
          </section>
          {errors.root && (
            <p role="alert" className="text-sm text-red-300">
              {errors.root.message}
            </p>
          )}
          <div className="space-y-3 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#e63832] text-base font-semibold text-white transition hover:bg-[#f04a42] disabled:cursor-wait disabled:opacity-70"
            >
              <PlusIcon />
              {isSubmitting ? "Criando..." : "Criar campanha"}
            </button>
            <Link
              href="/dashboard/campaigns"
              className="flex h-14 items-center justify-center rounded-lg border border-slate-500 text-base text-white transition hover:bg-slate-700"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
