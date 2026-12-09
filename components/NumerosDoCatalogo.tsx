import { contarVagas } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  const { total, iniciantes } = await contarVagas();

  return (
    <p className="text-sm text-suave">
      <strong>{total}</strong> vagas ·{" "}
      <strong>{iniciantes}</strong> aceitam quem está começando
    </p>
  );
}