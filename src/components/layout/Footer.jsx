import LogoFooter from "../Logo/LogoFotter.png"; // ajusta ruta/archivo si es diferente

export default function Footer() {
  return (
    <footer className="bg-[#0e4b25] text-white">
      {/* Cuerpo del footer */}
      <div className="container-max py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 items-start">
          {/* Columna izquierda: Información */}
          <div className="md:col-span-2 pr-0 md:pr-6">
            <h4 className="text-sm font-bold tracking-wide">INFORMACIÓN</h4>

            <ul className="mt-4 space-y-1 text-sm">
              <li>
                <span className="font-semibold">Dirección:</span>{" "}
                Jr. Puno N.º 153, Huancayo
              </li>
              <li>
                <span className="font-semibold">Teléfono:</span>{" "}
                +064 381539
              </li>
              <li>
                <span className="font-semibold">Email:</span>{" "}
                apoyosistemas@caj.org.pe
              </li>
            </ul>
          </div>

          {/* Columna derecha: Logo + powered by */}
          <div className="mt-8 md:mt-0 flex justify-center md:justify-end">
            <div className="flex flex-col items-center md:items-end">
              <img
                src={LogoFooter}
                alt="Powered by ICAJ"
                className="h-6 w-auto object-contain" // logo más grande
              />
              
            </div>
          </div>
        </div>
      </div>

      {/* Línea dorada */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#D7A32E] to-[#D7A32E] opacity-90"></div>

      {/* Copy */}
      <div className="container-max py-4 text-center">
        <p className="text-xs text-white/90">
          © 2024 Aula Virtual. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
