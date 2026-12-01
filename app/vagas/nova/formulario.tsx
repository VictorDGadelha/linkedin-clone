"use client";

import { useActionState } from "react";
import { criarVaga } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import AreaDeTexto from "@/components/ui/AreaDeTexto";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeVaga() {
  const [estado, acaoDoForm] = useActionState(criarVaga, ESTADO_INICIAL);
  const { valores, erros } = estado;

  return (
    // noValidate: quem valida é a ação. Sem ele, o navegador mostra o balão
    // dele, em outra língua e sem o aria-describedby.
    <form action={acaoDoForm} className="grid max-w-xl gap-4" noValidate>
      <Campo
        rotulo="Título"
        name="titulo"
        placeholder="ex: Pessoa Desenvolvedora Front-end Júnior"
        defaultValue={valores.titulo}
        erro={erros.titulo}
      />

      {/* (aula 07) O campo de Empresa saiu do formulário:
          a empresa vem da sessão de quem está publicando. */}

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
          className="size-4 accent-principal"
        />
        Aceita quem está começando
      </label>

      <div>
        <BotaoDeEnviar enviando="Publicando…">Publicar vaga</BotaoDeEnviar>
      </div>

      {/* A recusa que não é de campo nenhum — ex: "você não pode publicar". */}
      {estado.mensagem && (
        <p role="alert" className="m-0 text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
