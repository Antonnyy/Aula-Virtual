// src/components/catalog/CourseCard.jsx
import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <article className="rounded-lg bg-white shadow-md overflow-hidden">
      <div className="h-40 bg-gray-300 flex items-center justify-center">
        {/* Aquí podrías renderizar un ícono o imagen */}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-extrabold text-gray-900">{course.title}</h3>
        <p className="mt-2 text-sm text-gray-600 leading-relaxed">
          {course.summary}
        </p>

        <div className="mt-5">
          <Link
            to={`/cursos/${course.id}`}
            className="inline-flex items-center rounded-md bg-green-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-green-800 transition-colors"
          >
            Ver más
          </Link>
        </div>
      </div>
    </article>
  );
}
