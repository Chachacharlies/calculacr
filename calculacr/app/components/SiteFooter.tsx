export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-4xl px-5 py-8 text-sm text-zinc-500">
        <p className="mb-2">
          CalculaCR es una herramienta informativa e independiente, sin relación con la Caja
          Costarricense de Seguro Social (CCSS). No sustituye una consulta oficial ni asesoría
          legal, contable o financiera profesional. Verifica siempre tu situación específica en{" "}
          <a
            href="https://www.ccss.sa.cr"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-teal-800"
          >
            ccss.sa.cr
          </a>
          .
        </p>
        <p>© {new Date().getFullYear()} CalculaCR — hecho en Costa Rica.</p>
      </div>
    </footer>
  );
}
