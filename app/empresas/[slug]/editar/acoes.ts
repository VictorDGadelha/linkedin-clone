// empresas/[slug]/editar/acoes.ts
// Ações do formulário de edição de empresa.
"use server";

import { revalidatePath, updateTag } from "next/cache";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { buscarEmpresa, guardarEmpresa } from "@/lib/api";
import type { Estado } from "@/lib/tipos";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";


export async function salvarEmpresa(
  slug: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);

  // A pessoa Logada é quem está editando a empresa.
  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return {
      ok: false,
      erros:{},
      valores,
      mensagem: "Você não tem permissão para editar esta empresa.",
    }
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

  // Atualiza os dados armazenados em cache.
  updateTag("empresa");
  
  // A empresa aparece tanto na página de detalhe quanto na listagem.
  // Por isso as duas rotas precisam ser revalidadas após a alteração.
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