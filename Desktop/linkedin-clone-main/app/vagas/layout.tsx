import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vagas | Leque de Vagas",
  description: "Explore oportunidades na área de tecnologia.",
};

// Sem <html> e sem <body>: só o layout da RAIZ tem essas duas tags.
// Layout aninhado devolve só um pedaço de tela.
export default function LayoutVagas({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {/* Era cor fixa para fundo escuro: com text-suave, passa no contraste nos dois temas. */}
      <p className="mt-0 text-xs font-medium tracking-wider text-suave uppercase">
        Vagas abertas
      </p>
      {children}
    </section>
  );
}
