function Row({ title, grade }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-[13px] text-slate-700">{title}</span>
      <span className="text-[13px] font-semibold text-slate-900">{grade}</span>
    </div>
  );
}

export default function NotesCard() {
  const notes = [
    { title: "Examen Parcial - Derecho Penal", grade: "18.5" },
    { title: "Tarea Académica 1 - Litigación", grade: "16.0" },
    { title: "Participación en clase", grade: "20.0" },
  ];

  return (
    <div className="rounded-xl bg-white border border-slate-200 shadow-[0_2px_10px_rgba(16,24,40,.06)] p-4">
      <h3 className="font-semibold text-slate-800">Notas Recientes</h3>
      <div className="mt-2 divide-y divide-slate-100">
        {notes.map((n) => (
          <Row key={n.title} title={n.title} grade={n.grade} />
        ))}
      </div>
    </div>
  );
}
