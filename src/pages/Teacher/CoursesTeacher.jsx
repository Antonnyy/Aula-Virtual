// src/pages/Teacher/CoursesTeacher.jsx
import { Link } from "react-router-dom";


/** Paleta */
const GREEN = "#0e4b25";
const AMBER = "#e4a041";

/** Iconos simples (SVG inline) */
function Icon({ name, className = "h-4 w-4" }) {
  const common = `shrink-0 ${className}`;
  switch (name) {
    case "users":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" strokeWidth="2" />
          <circle cx="9" cy="7" r="4" strokeWidth="2" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeWidth="2" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeWidth="2" />
        </svg>
      );
    case "check":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M20 6L9 17l-5-5" strokeWidth="2" />
        </svg>
      );
    case "grades":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="4" width="18" height="16" rx="2" ry="2" strokeWidth="2" />
          <path d="M7 8h10M7 12h10M7 16h6" strokeWidth="2" />
        </svg>
      );
    case "report":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M9 17v-6M12 17V7M15 17v-3" strokeWidth="2" />
          <path d="M3 3h18v18H3z" strokeWidth="2" />
        </svg>
      );
    default:
      return null;
  }
}

/** Tarjeta por curso */
function CourseAdminCard({ title, toBase = "#" }) {
  const Item = ({ to, icon, children }) => {
    const content = (
      <div
        className="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
        style={{ transition: "all .15s ease" }}
      >
        <span className="rounded-md p-1.5" style={{ backgroundColor: `${AMBER}1A`, color: GREEN }}>
          <Icon name={icon} />
        </span>
        <span className="text-sm font-medium">{children}</span>
      </div>
    );
    return to ? <Link to={to}>{content}</Link> : content;
  };

  return (
    <section className="rounded-xl bg-white shadow-sm border border-slate-200">
      <header className="px-4 py-3 border-b border-slate-200">
        <h3 className="font-bold text-slate-800">{title}</h3>
      </header>

      <div className="p-4 space-y-3">
        <Item to={`${toBase}/participantes`} icon="users">
          Listado de participantes
        </Item>
        <Item to={`${toBase}/asistencia`} icon="check">
          Asistencia
        </Item>
        <Item to={`${toBase}/notas`} icon="grades">
          Registro de notas
        </Item>
        <Item to={`${toBase}/reportes`} icon="report">
          Reportes de avance
        </Item>
      </div>
    </section>
  );
}

/** Página: Mis Cursos (Docente) */
export default function CoursesTeacher() {
  const courses = [
    { id: "penal-avanzado", title: "Derecho Penal Avanzado" },
    { id: "litigacion-oral", title: "Litigación Oral" },
    { id: "procesal-civil", title: "Derecho Procesal Civil" },
    { id: "argumentacion", title: "Argumentación Jurídica" },
    { id: "constitucional", title: "Derecho Constitucional" },
    { id: "administrativo", title: "Derecho Administrativo" },
    { id: "laboral", title: "Derecho Laboral y Seguridad Social" },
    { id: "mercantil", title: "Derecho Mercantil" },
    { id: "internacional", title: "Derecho Internacional Público" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <CourseAdminCard key={c.id} title={c.title} toBase={`/docente/cursos/${c.id}`} />
        ))}
      </div>
    </div>
  );
}
