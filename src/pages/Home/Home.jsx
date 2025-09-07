import { useMemo, useState } from "react";
import Hero from "../../components/layout/Hero.jsx";
import CourseGrid from "../../components/catalog/CourseGrid.jsx";
import CourseFilters from "../../components/catalog/CourseFilters.jsx";
import LocationBlock from "../../components/layout/LocationBlock.jsx";
import { COURSES } from "../../data/courses.js";

const CATEGORIES = ["Categoría", "Diseño", "Programación", "Negocios", "Datos"];
const LEVELS = ["Nivel", "Inicial", "Intermedio", "Avanzado"];
const POPS = ["Popularidad", "Muy Alta", "Alta", "Media", "Baja"];

export default function Home() {
  // estado de filtros/busqueda
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [popularity, setPopularity] = useState(POPS[0]);

  // filtrar cursos
  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      const q = search.trim().toLowerCase();
      const byText =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q);

      const byCat = category === "Categoría" || c.category === category;
      const byLvl = level === "Nivel" || c.level === level;
      const byPop = popularity === "Popularidad" || c.popularity === popularity;

      return byText && byCat && byLvl && byPop;
    });
  }, [search, category, level, popularity]);

  return (
    <>
      <Hero />
     

      {/* Título */}
      <section className="bg-gray-50">
        <div className="container-max py-12">
          <div className="mb-6 text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
              CURSOS DISPONIBLES
            </h2>
          </div>

          {/* Filtros + buscador (mismo estilo que en Catálogo) */}
          <div className="mb-6 flex justify-center">
            <CourseFilters
              search={search}
              onSearchChange={setSearch}
              category={category}
              setCategory={setCategory}
              categories={CATEGORIES}
              level={level}
              setLevel={setLevel}
              levels={LEVELS}
              popularity={popularity}
              setPopularity={setPopularity}
              popularities={POPS}
            />
          </div>

          {/* Grid de cursos filtrados */}
          <CourseGrid courses={filtered} />

          {/* Estado sin resultados */}
          {filtered.length === 0 && (
            <div className="mt-10 rounded-xl border border-gray-200 p-8 text-center bg-white">
              <p className="text-gray-700 font-medium">
                No encontramos cursos con esos filtros.
              </p>
              <button
                className="mt-4 inline-flex items-center rounded-md border border-green-900 px-4 py-2 text-sm font-semibold text-green-900 hover:bg-green-50 transition-colors"
                onClick={() => {
                  setSearch("");
                  setCategory(CATEGORIES[0]);
                  setLevel(LEVELS[0]);
                  setPopularity(POPS[0]);
                }}
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </section>
      {/* 👉 Bloque de ubicación aquí */}
      <LocationBlock />
    </>
  );
}
