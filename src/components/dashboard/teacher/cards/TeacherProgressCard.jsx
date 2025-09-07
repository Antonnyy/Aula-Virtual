// src/components/dashboard/teacher/cards/TeacherProgressCard.jsx
export default function TeacherProgressCard() {
  const courses = [
    { name: "Derecho Penal Avanzado", progress: 75 },
    { name: "Litigación Oral", progress: 40 },
    { name: "Derecho Procesal Civil", progress: 90 },
  ];

  return (
    <section className="rounded-xl bg-white shadow-sm border border-slate-200">
      <header className="px-4 py-3 border-b border-slate-200">
        <h3 className="font-bold text-slate-800">Progreso de los Cursos asignados</h3>
      </header>

      <div className="p-4 space-y-4">
        {courses.map((c) => (
          <div key={c.name}>
            <div className="flex items-center justify-between text-sm text-slate-700">
              <span>{c.name}</span>
              <span className="font-semibold">{c.progress}%</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-slate-200">
              <div
                className="h-2 rounded-full bg-[#e4a041] transition-all"
                style={{ width: `${c.progress}%` }}
              />
            </div>
          </div>
        ))}

        <button
          className="mt-1 w-full rounded-md bg-[#0e4b25] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
          type="button"
        >
          Ver todos los cursos
          <span className="ml-1">↗</span>
        </button>
      </div>
    </section>
  );
}
