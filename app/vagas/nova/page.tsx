// app/vagas/nova/page.tsx
// Página Server Component (dinâmica ƒ pois lê a sessão de quem entrou).
// A tela pergunta `podePublicar(quem)` por conveniência; a tranca real
// mora na Server Action `criarVaga`.

import type { Metadata } from "next";
import Link from "next/link";
import { buscarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podePublicar } from "@/lib/permissoes";
import FormularioDeVaga from "./formulario";

export const metadata: Metadata = {
  title: "Publicar vaga · Leque de Vagas",
};

export default async function PublicarVaga() {
  const quem = await usuarioAtual();

  if (!podePublicar(quem)) {
    return (
      <section className="card-conteudo pagina-nova-vaga">
        <h1 className="titulo-nova-vaga">Publicar uma vaga</h1>
        <p className="subtitulo-nova-vaga">
          Só quem publica por uma empresa pode abrir vaga aqui.
        </p>
        <Link href="/vagas" className="link-externo">
          ← Voltar para todas as vagas
        </Link>
      </section>
    );
  }

  // A empresa é a da sessão: a página só mostra por qual se publica.
  const empresa = await buscarEmpresa(quem.empresaSlug);

  return (
    <section className="card-conteudo pagina-nova-vaga">
      <h1 className="titulo-nova-vaga">Publicar uma vaga</h1>
      <p className="subtitulo-nova-vaga">
        Publicando pela{" "}
        <strong>{empresa?.nome ?? quem.empresaSlug}</strong>.
      </p>
      <FormularioDeVaga />
    </section>
  );
}
