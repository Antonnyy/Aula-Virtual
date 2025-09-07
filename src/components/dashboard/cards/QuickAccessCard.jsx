function Row({ text }) {
  return (
    <div className="flex items-center gap-2 py-2">
      {/* bullet con color ámbar */}
      <span className="grid h-5 w-5 place-items-center rounded-md bg-amber-100 text-amber-600 text-[12px]"></span>
      <span className="text-[13px] text-slate-700">{text}</span>
    </div>
  );
}

export default function QuickAccessCard() {
  const items = [
    "Lectura 1 - Teoría del Delito.pdf",
    "Diapositivas Clase 3.pptx",
    "Jurisprudencia Relevante",
  ];

  return (
    <div className="rounded-xl bg-white border border-slate-200 shadow-[0_2px_10px_rgba(16,24,40,.06)] p-4">
      <h3 className="font-semibold text-slate-800">Acceso Rápido a Materiales</h3>
      <div className="mt-3 divide-y divide-slate-100">
        {items.map((t) => (
          <Row key={t} text={t} />
        ))}
      </div>
    </div>
  );
}
