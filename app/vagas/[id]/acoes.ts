"use server";

import { updateTag } from "next/cache";
import { guardarCandidatura } from "@/lib/api";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(
  anterior: Estado,
  dados: FormData
): Promise<Estado> {
  const valores = valoresDe(dados);
  const analise = EsquemaDaCandidatura.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const habilidades = dados.getAll("habilidades").map(String).filter(Boolean);

  const gravou = await guardarCandidatura(analise.data.vagaId, {
    nome: analise.data.nome,
    email: analise.data.email,
    habilidades,
  });

  if (!gravou.ok) {
    return {
      ok: false,
      erros: gravou.erros,
      valores,
      mensagem: gravou.mensagem,
    };
  }

  updateTag("candidaturas");
  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada." };
}
