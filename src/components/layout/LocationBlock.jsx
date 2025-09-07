export default function LocationBlock() {
    const address = "Jr. Puno 153, Huancayo, Perú"; // cambia si deseas
    const mapsQuery = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  
    return (
      <section className="bg-gray-50">
        <div className="container-max py-12">
          <div className="grid gap-8 lg:grid-cols-2 items-start">
            {/* Columna izquierda: textos */}
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-orange-500">
                Nuestra Ubicación
              </h3>
  
              <p className="mt-3 text-gray-700 leading-relaxed">
                Nos encontramos en una ubicación céntrica, de fácil acceso para todos nuestros estudiantes.
                Visítanos para conocer nuestras instalaciones.
              </p>
  
              <div className="mt-5 space-y-2">
                <p className="text-sm">
                  <span className="font-semibold text-orange-600">Dirección:</span>{" "}
                  <span className="text-green-950">{address}</span>
                </p>
                <p className="text-sm">
                  <span className="font-semibold text-orange-600">Horario de atención:</span>{" "}
                  <span className="text-green-950">Lunes a Viernes de 9:00 a 18:00 hrs</span>
                </p>
              </div>
  
              <a
                href={mapsQuery}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center rounded-md bg-green-900 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-green-800 transition-colors"
              >
                Cómo llegar
              </a>
            </div>
  
            {/* Columna derecha: mapa (placeholder) */}
            <div className="rounded-xl bg-slate-800 text-white/90 h-64 sm:h-72 md:h-80 flex items-center justify-center shadow-md border border-slate-700">
              <span className="tracking-wider">MAPA</span>
            </div>
          </div>
        </div>
      </section>
    );
  }
  