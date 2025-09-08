// src/pages/Teacher/MaterialsTeacher.jsx
import { useState, useRef } from "react";

const GREEN = "#0e4b25";
const AMBER = "#e4a041";

const COURSES = [
  "Derecho Penal Avanzado",
  "Litigación Oral",
  "Derecho Procesal Civil",
  "Argumentación Jurídica",
  "Derecho Constitucional",
  "Derecho Administrativo",
];

export default function MaterialsTeacher() {
  const [form, setForm] = useState({
    course: COURSES[0],
    title: "",
    description: "",
    file: null,
  });
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleFile = (file) =>
    setForm((f) => ({ ...f, file }));

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  const onSelectFile = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const removeFile = () =>
    setForm((f) => ({ ...f, file: null }));

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: enviar a backend (multipart/form-data)
    console.log("Guardar material:", form);
    alert("Material guardado (demo).");
  };

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Columna izquierda (form) */}
      <form
        onSubmit={onSubmit}
        className="lg:col-span-2 space-y-4"
      >
        {/* Detalles del material */}
        <section className="rounded-xl bg-white border border-slate-200 shadow-sm">
          <header className="px-4 py-3 border-b border-slate-200">
            <h2 className="font-semibold text-slate-800">Detalles del Material</h2>
          </header>

          <div className="p-4 space-y-4">
            {/* Curso */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Seleccionar Curso
              </label>
              <div className="relative">
                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm pr-8 focus:outline-none focus:ring-2"
                  style={{ outlineColor: GREEN }}
                >
                  {COURSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400">
                  ▾
                </span>
              </div>
            </div>

            {/* Título */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Título del Material
              </label>
              <input
                name="title"
                placeholder="p.ej., Introducción al SEO"
                value={form.title}
                onChange={handleChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
                style={{ outlineColor: GREEN }}
              />
            </div>

            {/* Descripción */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Descripción
              </label>
              <textarea
                name="description"
                rows={4}
                placeholder="Describe brevemente el contenido del material…"
                value={form.description}
                onChange={handleChange}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm resize-y focus:outline-none focus:ring-2"
                style={{ outlineColor: GREEN }}
              />
            </div>
          </div>
        </section>

        {/* Subir archivo (dropzone) */}
        <section className="rounded-xl bg-white border border-slate-200 shadow-sm">
          <header className="px-4 py-3 border-b border-slate-200">
            <h2 className="font-semibold text-slate-800">Subir Archivo</h2>
          </header>

          <div className="p-4">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              className={`flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 text-center transition
                ${dragOver ? "border-green-700 bg-green-50/40" : "border-slate-300 bg-slate-50/40"}`}
            >
              <div
                className="mb-2 grid place-content-center rounded-full p-2"
                style={{ backgroundColor: `${AMBER}1A`, color: GREEN }}
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" stroke="currentColor" fill="none">
                  <path d="M12 5v14M5 12h14" strokeWidth="2" />
                </svg>
              </div>
              <p className="text-sm text-slate-700">
                <span className="font-semibold">Click</span> para subir o arrastra y suelta
              </p>
              <p className="text-xs text-slate-500">
                PDF, MP4, PPTX, etc. (MAX. 50MB)
              </p>
              <input
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={onSelectFile}
              />
            </div>

            {form.file && (
              <div className="mt-3 flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: AMBER }} />
                  {form.file.name}
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  className="text-xs font-medium text-red-600 hover:underline"
                >
                  Quitar
                </button>
              </div>
            )}
          </div>
        </section>
      </form>

      {/* Columna derecha (preview + guardar) */}
      <aside className="space-y-4">
        {/* Previsualización */}
        <section className="rounded-xl bg-white border border-slate-200 shadow-sm">
          <header className="px-4 py-3 border-b border-slate-200">
            <h2 className="font-semibold text-slate-800">Previsualización</h2>
          </header>

          <div className="p-4 space-y-3">
            <div className="text-xs text-slate-500">
              {form.file ? form.file.name : "Sin archivo seleccionado"}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 aspect-video grid place-content-center">
              {form.file ? (
                <span className="text-sm text-slate-600">
                  {/\.(pdf|png|jpg|jpeg|gif)$/i.test(form.file.name)
                    ? "Previsualización básica (demo)"
                    : "Previsualización no disponible"}
                </span>
              ) : (
                <span className="text-sm text-slate-500">Previsualización no disponible</span>
              )}
            </div>
          </div>
        </section>

        {/* Guardar */}
        <button
          onClick={onSubmit}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-white font-semibold shadow transition"
          style={{ backgroundColor: GREEN }}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" stroke="currentColor" fill="none">
            <path d="M12 5v14M5 12h14" strokeWidth="2" />
          </svg>
          Guardar Material
        </button>
      </aside>
    </div>
  );
}
