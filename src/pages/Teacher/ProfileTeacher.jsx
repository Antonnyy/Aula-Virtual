export default function ProfileTeacher() {
    const teacher = {
      name: "Ariana Muñoz",
      id: "DOC-2024-9876",
      email: "ariana.munoz@icaj.edu.pe",
      phone: "+51 987 654 321",
      specialty: "Derecho Penal",
      avatar: "https://i.pravatar.cc/100?img=8",
    };
  
    return (
      <div className="p-6 max-w-4xl mx-auto">
        {/* Cabecera */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src={teacher.avatar}
            alt={teacher.name}
            className="h-20 w-20 rounded-full object-cover"
          />
          <div>
            <h1 className="text-xl font-bold text-slate-800">{teacher.name}</h1>
            <p className="text-sm text-slate-600">ID Profesor: {teacher.id}</p>
            <p className="text-sm text-green-700">{teacher.specialty}</p>
          </div>
        </div>
  
        {/* Información */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm font-medium text-slate-600">Correo</label>
            <input
              type="email"
              defaultValue={teacher.email}
              className="mt-1 w-full rounded border-gray-300 shadow-sm focus:ring-green-700 focus:border-green-700"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Teléfono</label>
            <input
              type="text"
              defaultValue={teacher.phone}
              className="mt-1 w-full rounded border-gray-300 shadow-sm focus:ring-green-700 focus:border-green-700"
            />
          </div>
        </div>
  
        {/* Cambiar contraseña */}
        <div className="border-t pt-4">
          <h2 className="text-lg font-semibold text-slate-800 mb-3">
            Cambiar Contraseña
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="password"
              placeholder="Contraseña actual"
              className="rounded border-gray-300 shadow-sm focus:ring-green-700 focus:border-green-700"
            />
            <input
              type="password"
              placeholder="Nueva contraseña"
              className="rounded border-gray-300 shadow-sm focus:ring-green-700 focus:border-green-700"
            />
            <input
              type="password"
              placeholder="Confirmar contraseña"
              className="rounded border-gray-300 shadow-sm focus:ring-green-700 focus:border-green-700"
            />
          </div>
        </div>
  
        <div className="mt-6">
          <button className="px-6 py-2 bg-green-900 text-white rounded hover:bg-green-800">
            Guardar Cambios
          </button>
        </div>
      </div>
    );
  }
  