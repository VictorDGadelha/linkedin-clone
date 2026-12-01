"use server"; // PRIMEIRA linha do arquivo. Antes de qualquer import.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { guardarVaga, buscarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podePublicar } from "@/lib/permissoes";
import type { Estado, Vaga } from "@/lib/tipos";

// DOIS parâmetros. Com useActionState o Next chama a ação com o estado
// anterior na frente — quem declara só (dados: FormData) recebe o ESTADO
// no lugar do formulário, e todo campo vira undefined sem nenhum erro.
export async function criarVaga(
  estadoAnterior: Estado,
  dados: FormData
): Promise<Estado> {
  const valores = valoresDe(dados);

  // 0. QUEM ESTÁ CHAMANDO? Antes de validar um campo sequer. A tela que
  //    mandou este POST pode ter sido desenhada para outra pessoa — ou nem
  //    ter existido. O que vale é o cookie que chegou AGORA, com o pedido.
  const quem = await usuarioAtual();
  if (!podePublicar(quem)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Só quem publica por uma empresa pode abrir vaga.",
    };
  }

  // 1. DESCONFIE. Nada do que chegou aqui passou pelo seu formulário: este
  //    POST pode ter sido montado na mão, sem HTML nenhum no meio.
  const analise = EsquemaDaVaga.safeParse(Object.fromEntries(dados));

  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  // 2. POR QUAL EMPRESA? Pela da SESSÃO. O formulário não escolhe mais: um
  //    <select> escolheria por qualquer uma — e o `podePublicar` lá em cima
  //    já garantiu ao TypeScript que `quem.empresaSlug` é string.
  const empresa = await buscarEmpresa(quem.empresaSlug);
  if (!empresa) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Sua empresa não está cadastrada.",
    };
  }

  // 3. FAÇA O TRABALHO. O id nasce AQUI, no servidor, e o DONO é quem está
  //    na sessão — nunca vindo do formulário.
  const vaga: Vaga = {
    ...analise.data,
    id: crypto.randomUUID(),
    empresa: empresa.nome,
    empresaSlug: empresa.slug,
  };
  await guardarVaga(vaga, quem.id);

  // 4. AVISE O CACHE. Sem esta linha a vaga existe e a listagem não
  //    mostra — porque na aula 04 vocês mandaram, por escrito, que ela
  //    não fosse buscar de novo antes de 60 segundos.
  revalidatePath("/vagas");

  // 5. SAIA. O redirect é a ÚLTIMA linha, e fora de qualquer try/catch —
  //    ele funciona lançando um erro de controle que o Next intercepta, e
  //    um catch em volta engole o redirecionamento em silêncio.
  redirect(`/vagas/${vaga.id}`);
}
