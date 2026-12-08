import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioDeEmpresa from "./formulario";

export const metadata: Metadata = {
  title: "Editar empresa",
};

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function PaginaDeEdicao({ params }: Props) {
  const { slug } = await params;
  const [quem, empresa] = await Promise.all([
    usuarioAtual(),
    buscarEmpresa(slug),
  ]);

  if (!quem) redirect("/entrar");
  if (!empresa) notFound();

  if (!podeEditarEmpresa(quem, empresa.slug)) {
    return (
      <section>
        <h1>Editar {empresa.nome}</h1>
        <p className="text-suave">
          Só quem fala pela {empresa.nome} edita este perfil.
        </p>
        <p>
          <Link href="/painel">← voltar para minha área</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h1>Editar {empresa.nome}</h1>
      <FormularioDeEmpresa empresa={empresa} />
    </section>
  );
}