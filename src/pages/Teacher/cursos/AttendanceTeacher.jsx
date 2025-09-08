import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Colores corporativos
const GREEN = "#0e4b25";
const AMBER = "#e4a041";

// ─────────────────────────────────────────────────────────────
// MOCK de asistencia. En producción cambia a fetch a tu backend
// ─────────────────────────────────────────────────────────────
function useAttendance(courseId) {
  // Fechas (columnas)
  const dates = ["04/03", "11/03", "18/03", "25/03", "01/04"];

  // Cursos (id -> nombre)
  const COURSES = {
    "penal-avanzado": "Derecho Penal Avanzado",
    "litigacion-oral": "Litigación Oral",
    "procesal-civil": "Derecho Procesal Civil",
    "argumentacion-juridica": "Argumentación Jurídica",
  };

  // Estados posibles: "P" (presente), "A" (ausente), "J" (justificado), "" (vacío)
  const DATA = {
    "penal-avanzado": [
      { id: 1, name: "Aguilar, Juan", items: ["P", "P", "A", "P", "P"] },
      { id: 2, name: "Benitez, María", items: ["P", "P", "P", "P", "P"] },
      { id: 3, name: "Castro, Carlos", items: ["P", "A", "A", "P", ""] },
      { id: 4, name: "Domínguez, Ana", items: ["P", "P", "P", "P", ""] },
      { id: 5, name: "Fernández, Luis", items: ["A", "P", "P", "P", ""] },
    ],
    "litigacion-oral": [],
    "procesal-civil": [],
    "argumentacion-juridica": [],
  };

  const courseName = COURSES[courseId] || "Curso";
  const rows = DATA[courseId] || [];

  return { courseName, dates, rows };
}

// util: porcentaje de presentes
function presentPct(items) {
  if (!items?.length) return 0;
  const present = items.filter((s) => s === "P").length;
  return Math.round((present / items.length) * 100);
}

// util: exportar CSV (usa el listado filtrado actual)
function downloadCSV(rows, dates, filename = "asistencia.csv") {
  const headers = ["N", "Alumno", ...dates, "Total (%)"];
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

  const lines = [headers.join(",")].concat(
    rows.map((r, i) =>
      [i + 1, r.name, ...r.items, presentPct(r.items)].map(escape).join(",")
    )
  );

  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// componente visual de la bolita (clickeable)
function AttendanceDot({ value, onClick }) {
  let style = { backgroundColor: "transparent", border: "1px solid #cbd5e1" };
  let title = "Sin marcar";

  if (value === "P") {
    style = { backgroundColor: GREEN };
    title = "Presente";
  } else if (value === "A") {
    style = { backgroundColor: "#dc2626" }; // rojo
    title = "Ausente";
  } else if (value === "J") {
    style = { backgroundColor: AMBER }; // justificado
    title = "Justificado";
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="h-4 w-4 rounded-full inline-block"
      style={style}
    />
  );
}

// orden de ciclo de estados al hacer clic
const STATES = ["P", "A", "J", ""]; // P → A → J → vacío → …

export default function AttendanceTeacher() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const { courseName, dates, rows } = useAttendance(courseId);

  // Mantener los datos en estado local (editable)
  const [localRows, setLocalRows] = useState(rows);

  // búsqueda + paginación
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return localRows;
    return localRows.filter((r) => r.name.toLowerCase().includes(t));
  }, [q, localRows]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Toggle de estado por celda
  const toggleCell = (rowId, dateIndex) => {
    setLocalRows((prev) =>
      prev.map((r) => {
        if (r.id !== rowId) return r;
        const current = r.items[dateIndex] || "";
        const next = STATES[(STATES.indexOf(current) + 1) % STATES.length];
        const items = [...r.items];
        items[dateIndex] = next;
        return { ...r, items };
      })
    );
  };

  // Navegación de paginación
  const prevPage = () => setPage((p) => Math.max(1, p - 1));
  const nextPage = () => setPage((p) => Math.min(pages, p + 1));
  const goToPage = (n) => setPage(Math.min(pages, Math.max(1, n)));

  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* Volver */}
      <button
        onClick={() => navigate("/docente/cursos")}
        className="text-sm hover:underline inline-flex items-center gap-2"
        style={{ color: GREEN }}
      >
        ← Volver a Mis Cursos
      </button>

      {/* Header */}
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-slate-900">
            Asistencia – {courseName}
          </h1>
          <p className="text-sm text-slate-600">
            Realiza el seguimiento de la asistencia de tus alumnos.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            placeholder="Buscar alumno…"
            className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
            style={{ outlineColor: GREEN }}
          />
          <button
            onClick={() =>
              downloadCSV(filtered, dates, `asistencia_${courseId}.csv`)
            }
            className="inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow"
            style={{ backgroundColor: GREEN }}
          >
            ⬇ Exportar
          </button>
        </div>
      </header>

      {/* Tabla */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2 text-left text-slate-700 font-semibold w-16">
                N°
              </th>
              <th className="px-3 py-2 text-left text-slate-700 font-semibold">
                Alumno
              </th>
              {dates.map((d) => (
                <th
                  key={d}
                  className="px-3 py-2 text-center text-slate-700 font-semibold"
                >
                  {d}
                </th>
              ))}
              <th className="px-3 py-2 text-right text-slate-700 font-semibold">
                Total asistencias
              </th>
            </tr>
          </thead>

          <tbody>
            {slice.length === 0 && (
              <tr>
                <td
                  colSpan={2 + dates.length + 1}
                  className="px-3 py-6 text-center text-slate-500"
                >
                  No hay alumnos que coincidan con la búsqueda.
                </td>
              </tr>
            )}

            {slice.map((r, idx) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-3 py-2 text-slate-700">
                  {(page - 1) * PAGE_SIZE + idx + 1}
                </td>
                <td className="px-3 py-2 text-slate-900">{r.name}</td>

                {dates.map((_, i) => (
                  <td key={i} className="px-3 py-2 text-center">
                    <AttendanceDot
                      value={r.items[i] || ""}
                      onClick={() => toggleCell(r.id, i)}
                    />
                  </td>
                ))}

                <td className="px-3 py-2 text-right text-slate-900">
                  {presentPct(r.items)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer / paginación */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 px-3 py-3">
          <p className="text-xs text-slate-500">
            Mostrando {slice.length} de {total} resultados
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={prevPage}
              disabled={page === 1}
              className="px-3 py-1.5 text-sm rounded border border-slate-300 disabled:opacity-50"
            >
              Anterior
            </button>

            {/* páginas (muestra las primeras 5 para no saturar) */}
            {Array.from({ length: Math.min(pages, 5) }).map((_, i) => {
              const n = i + 1;
              const active = n === page;
              return (
                <button
                  key={n}
                  onClick={() => goToPage(n)}
                  className={`px-3 py-1.5 text-sm rounded border ${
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
              onClick={nextPage}
              disabled={page === pages}
              className="px-3 py-1.5 text-sm rounded border border-slate-300 disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
