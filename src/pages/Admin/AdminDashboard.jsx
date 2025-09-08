import { useEffect, useState } from "react";
import { metrics, seed } from "../../api/admin";

const GREEN = "#0e4b25";
const AMBER = "#e4a041";

export default function AdminDashboard() {
  const [m, setM] = useState(null);

  useEffect(() => {
    seed(); // datos demo
    metrics().then(setM);
  }, []);

  if (!m) return <div className="p-6 text-slate-700">Cargando…</div>;

  const Card = ({ label, value }) => (
    <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-3xl font-bold text-slate-800">{value}</div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold" style={{color:GREEN}}>Panel Administrativo</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card label="Usuarios" value={m.totalUsers} />
        <Card label="Docentes" value={m.docentes} />
        <Card label="Alumnos" value={m.alumnos} />
        <Card label="Cursos" value={m.totalCourses} />
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5">
        <div className="font-semibold text-slate-800 mb-2">Estado de cursos</div>
        <div className="text-slate-600">
          Abiertos: <span className="font-semibold">{m.cursosAbiertos}</span>
        </div>
        <div className="mt-3 text-sm text-slate-500">
          * Conecta este panel a tus endpoints /stats cuando tengas backend.
        </div>
      </div>
    </div>
  );
}
