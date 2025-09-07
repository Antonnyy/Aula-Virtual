function ClassItem({ title, subtitle, action }) {
  return (
    <div className="rounded-md border border-slate-200 bg-white px-3 py-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-slate-800">{title}</div>
          <div className="text-[12px] text-slate-600">{subtitle}</div>
        </div>
        {action}
      </div>
    </div>
  );
}

export default function LiveClassesCard() {
  return (
    <div className="rounded-xl bg-white border border-slate-200 shadow-[0_2px_10px_rgba(16,24,40,.06)] p-4">
      <h3 className="font-semibold text-slate-800">Próximas Clases en Vivo</h3>

      <div className="mt-3 space-y-3">
        <ClassItem
          title="Derecho Procesal Civil"
          subtitle="Hoy - 6:00 PM"
          action={
            <button className="inline-flex items-center gap-2 rounded-md bg-[#0E3B2E] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-green-800">
              <span>🎥</span> Unirse a clase
            </button>
          }
        />
        <ClassItem
          title="Argumentación Jurídica"
          subtitle="Mañana - 7:00 PM"
          action={
            <span className="inline-flex items-center rounded-md bg-slate-100 px-3 py-1.5 text-[12px] font-semibold text-slate-600">
              Próximamente
            </span>
          }
        />
      </div>
    </div>
  );
}
