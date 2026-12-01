import type { Metadata } from "next";
import FormularioDeEntrada from "./formulario";

export const metadata: Metadata = {
  title: "Entrar · Leque de Vagas",
};

export default function Entrar() {
  return (
    <section className="card-conteudo pagina-nova-vaga">
      <h1 className="titulo-nova-vaga">Entrar</h1>
      <p className="subtitulo-nova-vaga">
        Acesse sua conta para publicar vagas ou acompanhar suas candidaturas.
      </p>
      <FormularioDeEntrada />
    </section>
  );
}
