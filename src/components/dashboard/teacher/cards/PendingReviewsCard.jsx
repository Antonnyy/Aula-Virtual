// src/components/dashboard/teacher/cards/PendingReviewsCard.jsx
export default function PendingReviewsCard() {
  const items = [
    "Examen Parcial – Derecho Penal",
    "Tarea Académica 2 – Litigación",
    "Tarea Académica 1 – Penal",
    "Tarea Académica 1 – Litigación",
    "Tarea Académica 1 – Derecho Procesal",
  ];

  return (
    <section className="rounded-xl bg-white shadow-sm border border-slate-200">
      <header className="px-4 py-3 border-b border-slate-200">
        <h3 className="font-bold text-slate-800">Exámenes pendientes de revisión</h3>
        <p className="text-xs text-slate-500">Tienes {items.length} evaluaciones por revisar.</p>
      </header>

      <ul className="p-4 space-y-2">
        {items.map((txt, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
            <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[#e4a041]" />
            {txt}
          </li>
        ))}
      </ul>

      <div className="px-4 pb-4">
        <button
          className="w-full rounded-md bg-[#0e4b25] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
          type="button"
        >
          Ir a Evaluaciones
        </button>
      </div>
    </section>
  );
}
