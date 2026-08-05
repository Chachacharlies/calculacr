import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-baseline gap-1">
          <span className="text-xl font-extrabold tracking-tight text-teal-800">Calcula</span>
          <span className="text-xl font-extrabold tracking-tight text-amber-600">CR</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-zinc-600">
          <Link href="/" className="hover:text-teal-800">
            CCSS independiente
          </Link>
          <Link href="/aguinaldo" className="hover:text-teal-800">
            Aguinaldo
          </Link>
          <Link href="/finiquito" className="hover:text-teal-800">
            Finiquito
          </Link>
          <Link href="/moroso" className="hover:text-teal-800">
            ¿Soy moroso?
          </Link>
        </nav>
      </div>
    </header>
  );
}
