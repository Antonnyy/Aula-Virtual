export default function ProgressCard() {
  const items = [
    { name: "Derecho Penal Avanzado", value: 75 },
    { name: "Litigación Oral", value: 40 },
  ];

  return (
    <div className="rounded-xl bg-white border border-slate-200 shadow-[0_2px_10px_rgba(16,24,40,.06)] p-4">
      <h3 className="font-semibold text-slate-800">Progreso del Curso</h3>

      <div className="mt-4 space-y-4">
        {items.map((it) => (
          <div key={it.name}>
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <span className="text-slate-700 truncate">{it.name}</span>
              <span className="font-semibold text-slate-900">{it.value}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#E3A21A]"
                style={{ width: `${it.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <button className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0E3B2E] px-4 py-2 text-sm font-semibold text-white hover:bg-green-800">
        Ver todos los cursos <span>↗</span>
      </button>
    </div>
  );
}
