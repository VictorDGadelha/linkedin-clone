"use client";

import { useState } from "react";
import Filtros from "./Filtros";
import CardDeVaga from "./CardDeVaga";
import type { Vaga } from "@/lib/tipos";

export default function MuralDeVagas({ vagas }: { vagas: Vaga[] }) {
  const [busca, setBusca] = useState("");
  const [area, setArea] = useState("Todas");

  const areas = ["Todas", ...Array.from(new Set(vagas.map((v) => v.area)))];

  const termo = busca.trim().toLowerCase();
  const visiveis = vagas.filter((vaga) => {
    const bateBusca =
      termo === "" ||
      vaga.titulo.toLowerCase().includes(termo) ||
      vaga.empresa.toLowerCase().includes(termo);
    const bateArea = area === "Todas" || vaga.area === area;
    return bateBusca && bateArea;
  });

  const aceitamIniciante = visiveis.filter((v) => v.aceitaIniciante).length;

  return (
    <section>
      <Filtros
        busca={busca}
        aoMudarBusca={setBusca}
        area={area}
        aoMudarArea={setArea}
        areas={areas}
      />

      {/* aria-live="polite": quando um chip ou a busca muda a conta, o leitor
          de tela lê a frase nova sozinho — sem tirar a pessoa de onde está. */}
      <p className="text-sm text-suave" aria-live="polite">
        <strong>{visiveis.length}</strong> de {vagas.length} vagas ·{" "}
        <strong>{aceitamIniciante}</strong> aceitam quem está começando
      </p>

      {visiveis.length === 0 ? (
        <p className="text-erro">Nenhuma vaga encontrada para esta busca.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {visiveis.map((vaga) => (
            <CardDeVaga key={vaga.id} vaga={vaga} />
          ))}
        </ul>
      )}
    </section>
  );
}