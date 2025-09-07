export default function MaterialsTeacher() {
    const materials = [
      { id: 1, course: "Derecho Penal Avanzado", file: "Apuntes Clase 1.pdf", type: "PDF" },
      { id: 2, course: "Litigación Oral", file: "Presentación Intro.pptx", type: "Presentación" },
      { id: 3, course: "Derecho Procesal Civil", file: "Lectura Complementaria.docx", type: "Documento" },
    ];
  
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Materiales Subidos
        </h1>
        <div className="space-y-3">
          {materials.map((m) => (
            <div
              key={m.id}
              className="bg-white shadow rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-slate-700">{m.file}</p>
                <p className="text-sm text-slate-500">
                  {m.course} · {m.type}
                </p>
              </div>
              <button className="px-4 py-2 text-sm bg-green-900 text-white rounded hover:bg-green-800">
                Descargar
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
  