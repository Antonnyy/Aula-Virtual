
import CourseGrid from "../../components/courses/CourseGrid";


const COURSES = [
  {
    id: "1",
    title: "Derecho Penal Avanzado",
    description:
      "Profundiza en los aspectos más complejos del derecho penal y su aplicación práctica.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Litigación Oral",
    description:
      "Desarrolla habilidades de argumentación y persuasión para juicios orales.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Derecho Procesal Civil",
    description:
      "Domina las etapas del proceso civil y las estrategias procesales más efectivas.",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Argumentación Jurídica",
    description:
      "Aprende a construir argumentos sólidos y convincentes en tus escritos y alegatos.",
    image:
      "https://images.unsplash.com/photo-1520975661595-6453be3f7070?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "5",
    title: "Derecho Constitucional Aplicado",
    description:
      "Analiza casos reales sobre control constitucional, derechos fundamentales y acciones de garantía.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "6",
    title: "Contratos y Obligaciones",
    description:
      "Estudia la teoría general del contrato y aprende a redactar cláusulas con criterios prácticos.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function MisCursos() {
  const handleOpenCourse = (c) => {
    // TODO: navigate(`/aula/curso/${c.id}`)
    console.log("Ver curso", c.id);
  };

  const handleOpenCert = (c) => {
    // TODO: navigate(`/aula/certificados?curso=${c.id}`)
    console.log("Ver certificado", c.id);
  };

  return (
    <div className="p-4 md:p-6 space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">Mis Cursos</h2>
      <CourseGrid
        courses={COURSES}
        onOpenCourse={handleOpenCourse}
        onOpenCert={handleOpenCert}
      />
    </div>
  );
}
