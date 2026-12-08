"use server";

import { signOut } from "@/auth";
import { updateTag } from "next/cache";
import { apagarPessoa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";
// Sair também é uma ação: apaga o cookie da sessão, e isso só se faz no servidor.
export async function sair() {
  await signOut({ redirectTo: "/" });
}
export async function apagarConta(estadoAnterior: Estado): Promise<Estado> {
  const quem = await usuarioAtual();
  if (!quem) return { ok: false, erros: {}, valores: {}, mensagem: "Entre para apagar a sua conta." };

  // 409 para quem publicou vaga: a API explica, e a mensagem vai para a tela.
  const gravou = await apagarPessoa(quem.id);
  if (!gravou.ok) return { ok: false, erros: {}, valores: {}, mensagem: gravou.mensagem };

  updateTag("candidaturas");
  // O crachá ainda diz o id de quem não existe mais: sair é a última coisa.
  await signOut({ redirectTo: "/" });
  return { ok: true, erros: {}, valores: {} };
}
