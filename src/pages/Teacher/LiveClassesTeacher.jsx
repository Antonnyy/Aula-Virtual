export default function LiveClassesTeacher() {
    const classes = [
      { id: 1, course: "Derecho Penal Avanzado", time: "Hoy - 6:00 PM", status: "Activa" },
      { id: 2, course: "Litigación Oral", time: "Mañana - 7:00 PM", status: "Programada" },
    ];
  
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Clases en Vivo
        </h1>
        <div className="space-y-3">
          {classes.map((c) => (
            <div
              key={c.id}
              className="bg-white shadow rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-slate-700">{c.course}</p>
                <p className="text-sm text-slate-500">{c.time}</p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm ${
                  c.status === "Activa"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  