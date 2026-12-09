import { prisma } from "@/lib/prisma";

export default async function NumerosDoCatalogo() {
  // O banco conta e devolve apenas um número inteiro, sem trafegar as linhas pela rede.
  const total = await prisma.vaga.count({
    where: { arquivada: false },
  });

  const iniciantes = await prisma.vaga.count({
    where: {
      arquivada: false,
      aceitaIniciante: true,
    },
  });

  return (
    <p className="numeros">
      <strong>{total}</strong> vagas ·{" "}
      <strong>{iniciantes}</strong> aceitam quem está começando
    </p>
  );
}