import { listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export const metadata = {
  title: "Vagas Abertas | Leque de Vagas",
  description: "Encontre vagas de tecnologia para quem está começando na carreira.",
};

export default async function ListaDeVagas() {
  const vagas = await listarVagas();

  return (
    <div>
      <h1>Vagas</h1>
      <MuralDeVagas vagas={vagas} />
    </div>
  );
}
