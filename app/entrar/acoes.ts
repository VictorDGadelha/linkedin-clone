"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { EsquemaDoLogin } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function entrar(
  estadoAnterior: Estado,
  dados: FormData
): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha; // a senha NUNCA volta para a tela, nem recusada

  const analise = EsquemaDoLogin.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  try {
    await signIn("credentials", { ...analise.data, redirectTo: "/painel" });
  } catch (erro) {
    // E-mail que não existe e senha errada caem AQUI, com a MESMA frase.
    if (erro instanceof AuthError) {
      return {
        ok: false,
        erros: {},
        valores,
        mensagem: "E-mail ou senha não conferem.",
      };
    }
    // Deu certo? Então o signIn LANÇOU o redirect para /painel. Ele sobe.
    throw erro;
  }

  return { ok: false, erros: {}, valores };
}
