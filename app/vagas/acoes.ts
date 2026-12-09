"use server";

import { updateTag } from "next/cache";
import { arquivarVaga, buscarVaga, desarquivarVaga } from "@/lib/api";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { podeArquivar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export async function arquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  /* O id continua num campo escondido, e continua trocável. A ação não confia
     nele para decidir: busca a vaga na API, e a vaga diz quem é o autor. O
     buscarDonoDaVaga da aula 07 sai — o buscarVaga já traz o autorId. */
  const [quem, vaga] = await Promise.all([
    usuarioAtual(),
    buscarVaga(analise.data.id),
  ]);
  if (!vaga || !podeArquivar(quem, vaga)) return;

  await arquivarVaga(vaga.id);
  updateTag("vagas");
}

/* (aula 10 · frente 1) O caminho de volta do arquivar, com a mesma tranca. */
export async function desarquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  const [quem, vaga] = await Promise.all([
    usuarioAtual(),
    buscarVaga(analise.data.id),
  ]);
  if (!vaga || !podeArquivar(quem, vaga)) return;

  await desarquivarVaga(vaga.id);
  updateTag("vagas");
}