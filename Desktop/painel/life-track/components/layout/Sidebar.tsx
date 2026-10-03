import Link from "next/link";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    label: "Peso",
    href: "/peso",
  },
  {
    label: "Alimentação",
    href: "/alimentacao",
  },
  {
    label: "Tarefas",
    href: "/tarefas",
  },
  {
    label: "Hábitos",
    href: "/habitos",
  },
  {
    label: "Histórico",
    href: "/historico",
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          LifeTrack
        </h1>

        <p className="text-sm text-gray-500">
          Painel pessoal
        </p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-lg px-4 py-3 text-gray-700 transition hover:bg-gray-100"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}