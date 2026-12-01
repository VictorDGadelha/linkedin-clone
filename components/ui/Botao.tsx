import type { ComponentProps } from "react";

/* O design system do Leque de Vagas começa aqui: um botão, três jeitos.
   Quem usa escolhe a VARIANTE, não as classes — e no dia em que o botão
   mudar, ele muda neste arquivo só. */
const VARIANTES = {
  primario: "bg-principal text-fundo hover:opacity-90",
  secundario: "border border-borda-campo text-principal hover:bg-superficie",
  perigo: "border border-erro text-erro hover:bg-erro hover:text-fundo",
};

type Props = ComponentProps<"button"> & {
  variante?: keyof typeof VARIANTES;
};

export default function Botao({
  variante = "primario",
  type = "button",
  className = "",
  ...props
}: Props) {
  return (
    <button
      // type="button" por padrão: dentro de um <form>, botão sem type envia
      // o formulário. Quem envia de propósito pede type="submit".
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variante]} ${className}`}
      {...props}
    />
  );
}
