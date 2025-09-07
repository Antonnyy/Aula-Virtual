export default function ReviewsTeacher() {
    const reviews = [
      { id: 1, student: "Carlos Pérez", course: "Derecho Penal", type: "Examen Parcial", status: "Pendiente" },
      { id: 2, student: "María Gómez", course: "Litigación Oral", type: "Tarea Académica 1", status: "Pendiente" },
      { id: 3, student: "Luis Torres", course: "Procesal Civil", type: "Examen Final", status: "Revisado" },
    ];
  
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Evaluaciones por Revisar
        </h1>
        <div className="space-y-3">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-white shadow rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-slate-700">
                  {r.type} - {r.course}
                </p>
                <p className="text-sm text-slate-500">
                  Alumno: {r.student}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm ${
                  r.status === "Pendiente"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  