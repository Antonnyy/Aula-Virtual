import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Colores corporativos
const GREEN = "#0e4b25";
const AMBER = "#e4a041";

// --- MOCK: obtén participantes por curso (en producción → fetch a tu backend)
function useParticipants(courseId) {
  // catálogo de cursos (id: nombre)
  const COURSES = {
    "penal-avanzado": "Derecho Penal Avanzado",
    "litigacion-oral": "Litigación Oral",
    "procesal-civil": "Derecho Procesal Civil",
    "argumentacion-juridica": "Argumentación Jurídica",
  };

  // participantes por curso (simulado)
  const DATA = {
    "penal-avanzado": [
      { id: 1, name: "Aguilar, Juan Carlos", email: "juan.aguilar@email.com", phone: "987 654 321", last: "12/05/2024 10:30 AM" },
      { id: 2, name: "Benavides, María Fernanda", email: "maria.benavides@email.com", phone: "912 345 678", last: "12/05/2024 09:15 AM" },
      { id: 3, name: "Castañeda, Luis Alberto", email: "luis.castaneda@email.com", phone: "955 876 543", last: "11/05/2024 08:00 PM" },
      { id: 4, name: "Díaz, Sofía Valentina", email: "sofia.diaz@email.com", phone: "943 210 987", last: "12/05/2024 11:00 AM" },
      { id: 5, name: "Espinoza, Ricardo", email: "ricardo.espinoza@email.com", phone: "999 888 777", last: "10/05/2024 05:45 PM" },
      { id: 6, name: "Flores, Andrea Carolina", email: "andrea.flores@email.com", phone: "976 543 210", last: "12/05/2024 10:50 AM" },
      { id: 7, name: "García, Pedro Miguel", email: "pedro.garcia@email.com", phone: "921 098 765", last: "11/05/2024 07:20 PM" },
      // … agrega más para probar paginación
    ],
    "litigacion-oral": [],
    "procesal-civil": [],
    "argumentacion-juridica": [],
  };

  const courseName = COURSES[courseId] || "Curso";
  const participants = DATA[courseId] || [];
  return { courseName, participants };
}

// util: exportar CSV
function downloadCSV(rows, filename = "participantes.csv") {
  if (!rows?.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv =
    [headers.join(",")]
      .concat(rows.map((r) => headers.map((h) => escape(r[h])).join(",")))
      .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ParticipantsTeacher() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const { courseName, participants } = useParticipants(courseId);

  // búsqueda y paginación
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return participants;
    return participants.filter((p) =>
      [p.name, p.email, p.phone, p.last].some((v) =>
        String(v).toLowerCase().includes(term)
      )
    );
  }, [q, participants]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // UI
  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* Breadcrumb / Volver */}
      <button
        onClick={() => navigate("/docente/cursos")}
        className="text-sm hover:underline inline-flex items-center gap-2"
        style={{ color: GREEN }}
      >
        ← Volver a Mis Cursos
      </button>

      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            Listado de Participantes
          </h1>
          <p className="text-sm text-slate-600">
            Curso: <span className="font-medium">{courseName}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              downloadCSV(
                filtered.map((p, i) => ({
                  N: i + 1,
                  Nombre: p.name,
                  Email: p.email,
                  Telefono: p.phone,
                  "Ultimo Acceso": p.last,
                })),
                `participantes_${courseId}.csv`
              )
            }
            className="inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow"
            style={{ backgroundColor: GREEN }}
          >
            ⬇ Descargar Listado
          </button>
        </div>
      </header>

      {/* Toolbar de búsqueda */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-3">
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setPage(1); }}
          placeholder="Buscar participante…"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
          style={{ outlineColor: GREEN }}
        />
      </div>

      {/* Tabla */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2 text-left text-slate-700 font-semibold w-16">N°</th>
              <th className="px-3 py-2 text-left text-slate-700 font-semibold">Nombre Completo</th>
              <th className="px-3 py-2 text-left text-slate-700 font-semibold">Correo Electrónico</th>
              <th className="px-3 py-2 text-left text-slate-700 font-semibold">Teléfono</th>
              <th className="px-3 py-2 text-left text-slate-700 font-semibold">Último Acceso</th>
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-slate-500">
                  No hay participantes que coincidan con la búsqueda.
                </td>
              </tr>
            )}

            {slice.map((p, idx) => (
              <tr key={p.id} className="border-t border-slate-100">
                <td className="px-3 py-2 text-slate-700">
                  {(page - 1) * PAGE_SIZE + idx + 1}
                </td>
                <td className="px-3 py-2 text-slate-900">{p.name}</td>
                <td className="px-3 py-2 text-slate-700">{p.email}</td>
                <td className="px-3 py-2 text-slate-700">{p.phone}</td>
                <td className="px-3 py-2 text-slate-700">{p.last}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer: info + paginación */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 px-3 py-3">
          <p className="text-xs text-slate-500">
            Mostrando {slice.length} de {total} participantes
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-2 py-1 text-sm rounded border border-slate-300 disabled:opacity-50"
            >
              Anterior
            </button>
            {Array.from({ length: pages }).slice(0, 5).map((_, i) => {
              const n = i + 1;
              const active = n === page;
              return (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`px-2 py-1 text-sm rounded border ${
                    active ? "text-white" : "text-slate-800"
                  }`}
                  style={{
                    borderColor: active ? GREEN : "#cbd5e1",
                    backgroundColor: active ? GREEN : "white",
                  }}
                >
                  {n}
                </button>
              );
            })}
            <button
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={page === pages}
              className="px-2 py-1 text-sm rounded border border-slate-300 disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
