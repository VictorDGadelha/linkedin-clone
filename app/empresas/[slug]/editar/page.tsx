
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { buscarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";
import FormularioDeEmpresa from "./formulario";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function PaginaDeEdicao({ params }: Props) {
  const { slug } = await params;

  const [quem, empresa] = await Promise.all([
    usuarioAtual(),
    buscarEmpresa(slug),
  ]);

  if (!quem) {
    redirect("/entrar");
  }

  if (!empresa) {
    notFound();
  }

  if (!podeEditarEmpresa(quem, empresa.slug)) {
    return (
      <section>
        <h1>Editar {empresa.nome}</h1>

        <p className="text-suave">
          Só quem fala pela {empresa.nome} edita este perfil.
        </p>

        <p>
          <Link href="/painel">
            ← voltar para minha área
          </Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h1>Editar Empresa</h1>

      <FormularioDeEmpresa empresa={empresa} />
    </section>
  );
}
