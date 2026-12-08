"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import AreaDeTexto from "@/components/ui/AreaDeTexto";
import { ESTADO_INICIAL, type Estado, type Vaga } from "@/lib/tipos";

type Props = {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  vaga?: Vaga; // editar: o que a vaga tem agora. Publicar: nada.
  botao: string;
  enviando: string;
};

/* (aula 10) O mesmo formulário publica e edita. O que muda é a ação que ele
   chama e o que já vem preenchido. */
export default function FormularioDeVaga({
  acao,
  vaga,
  botao,
  enviando,
}: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);
  const { erros } = estado;

  // Antes do primeiro envio, o que a vaga já tem. Depois de uma recusa, o que
  // a pessoa digitou: ninguém digita tudo de novo.
  const valores = estado === ESTADO_INICIAL ? valoresDa(vaga) : estado.valores;

  return (
    /* A key: depois de um envio, o React 19 devolve cada campo ao valor que
       ele tinha quando apareceu — e o checkbox desmarcava sozinho. Uma key
       nova faz os campos nascerem de novo, já com os valores que voltaram. */
    <form
      action={acaoDoForm}
      className="grid max-w-xl gap-4"
      key={JSON.stringify(valores)}
      noValidate
    >
      <Campo
        rotulo="Título"
        name="titulo"
        placeholder="ex: Pessoa Desenvolvedora Front-end Júnior"
        defaultValue={valores.titulo}
        erro={erros.titulo}
      />

      <Campo
        rotulo="Área"
        name="area"
        placeholder="ex: Front-end, Back-end, Dados, QA, Design"
        defaultValue={valores.area}
        erro={erros.area}
      />

      <Campo
        rotulo="Senioridade"
        name="senioridade"
        placeholder="ex: Estágio, Júnior, Pleno"
        defaultValue={valores.senioridade}
        erro={erros.senioridade}
      />

      <Campo
        rotulo="Local"
        name="local"
        placeholder="ex: Remoto, Híbrido ou São Paulo – SP"
        defaultValue={valores.local}
        erro={erros.local}
      />

      <AreaDeTexto
        rotulo="Descrição (mín. 80 caracteres)"
        name="descricao"
        placeholder="Descreva as responsabilidades, requisitos e benefícios da vaga…"
        defaultValue={valores.descricao}
        erro={erros.descricao}
      />

      {/* O <label> em volta do checkbox: clicar no texto marca a caixa. */}
      <label className="flex w-fit cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="aceitaIniciante"
          defaultChecked={valores.aceitaIniciante === "on"}
          className="size-4 accent-principal"
        />
        Aceita quem está começando
      </label>

      <div>
        <BotaoDeEnviar enviando={enviando}>{botao}</BotaoDeEnviar>
      </div>

      {estado.mensagem && (
        <p role="alert" className="m-0 text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}

/** A vaga no formato do formulário: tudo texto, e o checkbox marcado é "on". */
function valoresDa(vaga?: Vaga): Record<string, string> {
  if (!vaga) return {};
  return {
    titulo: vaga.titulo,
    area: vaga.area,
    senioridade: vaga.senioridade,
    local: vaga.local,
    descricao: vaga.descricao,
    ...(vaga.aceitaIniciante ? { aceitaIniciante: "on" } : {}),
  };
}
