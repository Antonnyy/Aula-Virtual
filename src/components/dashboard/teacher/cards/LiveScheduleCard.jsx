// src/components/dashboard/teacher/cards/LiveScheduleCard.jsx
import { useState } from "react";

export default function LiveScheduleCard() {
  const [form, setForm] = useState({
    course: "",
    link: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: enviar al backend
    alert(`Clase programada:\nCurso: ${form.course}\nLink: ${form.link}`);
  };

  return (
    <section className="rounded-xl bg-white shadow-sm border border-slate-200">
      <header className="px-4 py-3 border-b border-slate-200">
        <h3 className="font-bold text-slate-800">Programar Clases en Vivo</h3>
      </header>

      <form onSubmit={onSubmit} className="p-4 space-y-3">
        <div>
          <label className="text-sm font-medium text-slate-700">Curso</label>
          <select
            name="course"
            value={form.course}
            onChange={onChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e4b25]"
          >
            <option value="">Seleccionar curso</option>
            <option>Derecho Penal Avanzado</option>
            <option>Litigación Oral</option>
            <option>Derecho Procesal Civil</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Link de la clase</label>
          <input
            type="url"
            name="link"
            placeholder="https://meet.google.com/xyz-abc-def"
            value={form.link}
            onChange={onChange}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0e4b25]"
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-md bg-[#0e4b25] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
        >
          Programar Clase
        </button>
      </form>
    </section>
  );
}
