// src/data/courses.js
export const COURSES = [
    {
      id: "dg",
      icon: "cap",
      title: "Curso de Diseño Gráfico",
      summary:
        "Aprende los fundamentos del diseño gráfico y domina herramientas líderes del sector.",
      category: "Diseño",
      level: "Inicial",
      popularity: "Alta",
    },
    {
      id: "fs",
      icon: "code",
      title: "Desarrollo Web Full-Stack",
      summary:
        "Conviértete en un desarrollador web completo, desde el frontend hasta el backend.",
      category: "Programación",
      level: "Intermedio",
      popularity: "Muy Alta",
    },
    {
      id: "mk",
      icon: "brief",
      title: "Marketing Digital",
      summary:
        "Descubre estrategias y herramientas para potenciar negocios en el mundo digital.",
      category: "Negocios",
      level: "Inicial",
      popularity: "Media",
    },
    {
      id: "ad",
      icon: "chart",
      title: "Análisis de Datos",
      summary:
        "Aprende a interpretar datos y a tomar decisiones basadas en información valiosa.",
      category: "Datos",
      level: "Intermedio",
      popularity: "Alta",
    },
  ];
  
  export const getCourseById = (id) => COURSES.find((c) => c.id === id);
  