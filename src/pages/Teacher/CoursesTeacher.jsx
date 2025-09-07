export default function CoursesTeacher() {
    const courses = [
      { id: 1, name: "Derecho Penal Avanzado", students: 25 },
      { id: 2, name: "Litigación Oral", students: 30 },
      { id: 3, name: "Derecho Procesal Civil", students: 18 },
    ];
  
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Cursos que impartes
        </h1>
        <div className="space-y-3">
          {courses.map((c) => (
            <div
              key={c.id}
              className="bg-white shadow rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-slate-700">{c.name}</p>
                <p className="text-sm text-slate-500">
                  Estudiantes inscritos: {c.students}
                </p>
              </div>
              <button className="px-4 py-2 text-sm bg-green-900 text-white rounded hover:bg-green-800">
                Gestionar
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
  