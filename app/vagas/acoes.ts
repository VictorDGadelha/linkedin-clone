"use server";

import { revalidatePath, updateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { buscarVaga, desarquivarVaga } from "@/lib/api";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { podeArquivar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export async function arquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  /* O id continua num campo escondido, e continua trocável. A ação não confia
     nele para decidir: busca a vaga na API, e a vaga diz quem é o autor. */
  const [quem, vaga] = await Promise.all([
    usuarioAtual(),
    buscarVaga(analise.data.id),
  ]);
  if (!vaga || !podeArquivar(quem, vaga)) return;

  // Aula 06: update no banco (soft-delete), sem apagar o registro nem candidaturas
  await prisma.vaga.update({
    where: { id: vaga.id },
    data: { arquivada: true },
  });

  // Continua necessário. O banco não avisa o cache — nunca avisou.
  updateTag("vagas");
  revalidatePath("/vagas");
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
  revalidatePath("/vagas");
}