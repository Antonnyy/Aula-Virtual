export default function ModuleList({ syllabus = [] }) {
    if (!syllabus.length) {
      return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 text-gray-600">
          Aún no hay temario disponible.
        </div>
      );
    }
  
    return (
      <div className="space-y-4">
        {syllabus.map((m) => (
          <div key={m.id} className="rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
              <h4 className="font-semibold text-gray-900">{m.title}</h4>
              <span className="text-xs text-gray-500">
                {m.lessons?.length || 0} lecciones
              </span>
            </div>
            <ul className="divide-y divide-gray-100">
              {m.lessons?.map((l) => (
                <li key={l.id} className="px-5 py-3 text-sm text-gray-700">
                  {l.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  