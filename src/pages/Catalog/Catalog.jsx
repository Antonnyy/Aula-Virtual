// src/pages/Catalog/Catalog.jsx
import { useMemo, useState } from "react";
import CourseFilters from "../../components/catalog/CourseFilters.jsx";
import CourseGrid from "../../components/catalog/CourseGrid.jsx";
import { COURSES } from "../../data/courses.js";

const CATEGORIES = ["Categoría", "Diseño", "Programación", "Negocios", "Datos"];
const LEVELS = ["Nivel", "Inicial", "Intermedio", "Avanzado"];
const POPS = ["Popularidad", "Muy Alta", "Alta", "Media", "Baja"];

export default function Catalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [popularity, setPopularity] = useState(POPS[0]);

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      const q = search.trim().toLowerCase();
      const matchQ = !q || c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q);
      const matchCat = category === "Categoría" || c.category === category;
      const matchLvl = level === "Nivel" || c.level === level;
      const matchPop = popularity === "Popularidad" || c.popularity === popularity;
      return matchQ && matchCat && matchLvl && matchPop;
    });
  }, [search, category, level, popularity]);

  return (
    <section className="bg-gray-50">
      <div className="container-max py-8 md:py-10">
        <h1 className="text-center text-2xl md:text-3xl font-extrabold text-gray-900">
          CURSOS DISPONIBLES
        </h1>

        <div className="mt-5 flex justify-center">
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

        <div className="mt-6 md:mt-8">
          <CourseGrid courses={filtered} />
        </div>
      </div>
    </section>
  );
}
