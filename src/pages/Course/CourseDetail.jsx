import { useParams, Link } from "react-router-dom";
import { getCourseById } from "../../data/courses";
import ModuleList from "../../components/course/ModuleList";

function Icon({ name }) {
  const cls = "h-8 w-8 text-gray-600";
  switch (name) {
    case "code":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 18l6-6-6-6" />
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M8 6l-6 6 6 6" />
        </svg>
      );
    case "cap":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 8l9-4 9 4-9 4-9-4z" strokeWidth="2" />
          <path d="M21 10v3a9 9 0 0 1-18 0v-3" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="9" strokeWidth="2" />
        </svg>
      );
  }
}

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = getCourseById(courseId);

  if (!course) {
    return (
      <section className="container-max py-12">
        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Curso no encontrado</h1>
          <p className="mt-2 text-gray-600">Verifica el enlace o vuelve al catálogo.</p>
          <Link
            to="/cursos"
            className="mt-4 inline-flex items-center rounded-md border border-green-900 px-4 py-2 text-sm font-semibold text-green-900 hover:bg-green-50"
          >
            Volver al catálogo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50">
      <div className="container-max py-8 md:py-10">
        {/* Cabecera con icono y meta */}
        <div className="rounded-lg bg-white shadow-md overflow-hidden">
          <div className="h-44 bg-gray-300 flex items-center justify-center">
            <Icon name={course.icon} />
          </div>
          <div className="px-6 py-5">
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
              {course.title}
            </h1>
            <p className="mt-2 text-gray-700">{course.summary}</p>

            {/* Chips / meta */}
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {course.category}
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {course.level}
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                Popularidad: {course.popularity}
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {course.hours} horas
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {course.mode}
              </span>
            </div>

            {/* CTA */}
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="inline-flex items-center rounded-md bg-green-900 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-green-800">
                Inscribirse
              </button>
              <Link
                to="/cursos"
                className="inline-flex items-center rounded-md border border-green-900 px-5 py-2.5 text-sm font-semibold text-green-900 hover:bg-green-50"
              >
                Volver al catálogo
              </Link>
            </div>
          </div>
        </div>

        {/* Contenido: Temario + Docentes */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Temario</h3>
            <ModuleList syllabus={course.syllabus} />
          </div>

          <aside className="space-y-4">
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <h3 className="text-lg font-bold text-gray-900">Docente(s)</h3>
              <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
                {course.teachers?.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <h3 className="text-lg font-bold text-gray-900">Requisitos</h3>
              <p className="mt-2 text-sm text-gray-700">
                Conexión estable a Internet y tiempo de dedicación recomendado.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
