import { cache } from "react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

/* QUEM ESTÁ AÍ? O cookie diz o id; o banco diz o resto. O `cache` do React faz
   a consulta rodar UMA vez por pedido, por mais que perguntem. */
export const usuarioAtual = cache(async () => {
  const sessao = await auth();
  const id = sessao?.user?.id;
  if (!id) return null;

  // `select`: a senhaHash nunca sai deste arquivo, nem por engano.
  return prisma.pessoa.findUnique({
    where: { id },
    select: { id: true, nome: true, email: true, papel: true, empresaSlug: true },
  });
});

/** O que o `usuarioAtual()` devolve quando alguém entrou. */
export type Quem = NonNullable<Awaited<ReturnType<typeof usuarioAtual>>>;
