// empresas/[slug]/editar/acoes.ts
// Ações do formulário de edição de empresa.
"use server";

import { revalidatePath, updateTag } from "next/cache";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { buscarEmpresa, guardarEmpresa } from "@/lib/api";
import type { Estado } from "@/lib/tipos";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export async function salvarEmpresa(
  slug: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);

  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Só quem fala por esta empresa pode editar seu perfil.",
    };
  }

  const analise = EsquemaDaEmpresa.safeParse(
    Object.fromEntries(dados),
  );

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
    };
  }

  const atual = await buscarEmpresa(slug);

  if (!atual) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Empresa não encontrada.",
    };
  }

  const gravou = await guardarEmpresa({
    ...atual,
    ...analise.data,
  });

  if (!gravou.ok) {
    return {
      ok: false,
      erros: gravou.erros,
      valores,
      mensagem: gravou.mensagem,
    };
  }

  // A empresa aparece tanto na página de detalhe quanto na listagem.
  // Por isso as duas rotas precisam ser revalidadas após a alteração.
  updateTag("empresas");
  revalidatePath(`/empresas/${slug}`);
  revalidatePath("/empresas");

  // Não redirecionamos: a pessoa permanece na página de edição.
  return {
    ok: true,
    erros: {},
    valores,
    mensagem: "Perfil atualizado.",
  };
}