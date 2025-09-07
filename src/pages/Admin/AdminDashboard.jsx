// src/pages/Admin/AdminDashboard.jsx
export default function AdminDashboard() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Resumen</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="rounded-lg bg-white shadow p-4">Total usuarios: 0</div>
        <div className="rounded-lg bg-white shadow p-4">Total cursos: 0</div>
        <div className="rounded-lg bg-white shadow p-4">Inscripciones: 0</div>
      </div>
    </section>
  );
}
