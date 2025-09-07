// src/pages/Contact/Contact.jsx
export default function Contact() {
    // 👉 cambia estos datos por los reales
    const advisor = {
      name: "Sofía García",
      role: "Asesora de cursos",
      bio:
        "Sofía es experta en educación con más de 5 años de experiencia ayudando a estudiantes a encontrar el curso perfecto.",
      avatar: "https://www.shutterstock.com/image-photo/portrait-smiling-young-woman-posing-600nw-2409647495.jpg",
      whatsapp: "51987654321", // sin + ni espacios
      email: "asesoria@icaj.edu.pe",
    };
  
    const whatsappHref = `https://wa.me/${advisor.whatsapp}?text=Hola%20Sof%C3%ADa,%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20los%20cursos.`;
  
    return (
      <div className="container-max py-12">
        {/* Cabecera centrada */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto h-28 w-28 overflow-hidden rounded-full ring-2 ring-slate-200">
            <img
              src={advisor.avatar}
              alt={advisor.name}
              className="h-full w-full object-cover"
            />
          </div>
  
          <h1 className="mt-4 text-2xl font-semibold text-slate-900">
            {advisor.name}
          </h1>
          <p className="text-sm text-slate-500">{advisor.role}</p>
  
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-slate-700">
            {advisor.bio}
          </p>
  
          {/* Botón WhatsApp */}
          <div className="mt-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-brand-green px-5 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M20 3.5A10 10 0 004.1 17.7L3 21l3.3-1.1A10 10 0 1020 3.5zM12 20a8 8 0 01-4.1-1.1l-.3-.2-2.4.8.8-2.3-.2-.3A8 8 0 1112 20zm4.2-5.5c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8.9-.1.1-.3.1-.5 0-1-.4-1.9-1.1-2.6-2-.2-.3-.2-.4 0-.6.1-.1.2-.3.3-.4.1-.1.1-.2.2-.3.1-.1.1-.2.2-.3 0-.1 0-.2 0-.3 0-.1-.1-.2-.1-.3s-.6-1.4-.8-1.8c-.2-.4-.4-.3-.6-.3h-.5c-.2 0-.3.1-.5.2-.2.2-.7.6-.7 1.6s.7 1.9.8 2.1c.1.2 1.4 2.1 3.4 3 .5.2.9.4 1.2.5.5.2 1 .2 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-.9.1-1 0-.2-.2-.2-.4-.3z" />
              </svg>
              Contactar por WhatsApp
            </a>
          </div>
  
          {/* Línea divisoria */}
          <div className="mx-auto mt-10 h-px w-full max-w-2xl bg-slate-200" />
        </div>
  
        {/* Bloque info / formulario opcional */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-2">
          {/* Datos de contacto rápidos */}
          <div className="card p-5">
            <h2 className="text-[15px] font-semibold text-slate-900">
              Información de contacto
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Escríbenos y te ayudaremos a resolver cualquier duda sobre
              inscripciones, pagos y certificados.
            </p>
  
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-700">
                  ☎
                </span>
                <a
                  href={whatsappHref}
                  className="text-brand-green hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  +{advisor.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-700">
                  ✉
                </span>
                <a
                  href={`mailto:${advisor.email}`}
                  className="text-slate-700 hover:underline"
                >
                  {advisor.email}
                </a>
              </li>
            </ul>
  
            <div className="mt-6 rounded-md bg-amber-50 p-4 text-[13px] text-amber-800 ring-1 ring-amber-200">
              Horario de atención: <strong>Lun–Vie 9:00–18:00</strong>
            </div>
          </div>
  
          {/* Formulario (opcional, client-only) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Mensaje enviado (demo).");
            }}
            className="card p-5"
          >
            <h2 className="text-[15px] font-semibold text-slate-900">
              Enviar mensaje
            </h2>
  
            <div className="mt-4 grid gap-3">
              <label className="block">
                <span className="mb-1 block text-[12px] font-medium text-slate-700">
                  Nombre y apellido
                </span>
                <input
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
                  required
                />
              </label>
  
              <label className="block">
                <span className="mb-1 block text-[12px] font-medium text-slate-700">
                  Correo electrónico
                </span>
                <input
                  type="email"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
                  required
                />
              </label>
  
              <label className="block">
                <span className="mb-1 block text-[12px] font-medium text-slate-700">
                  Mensaje
                </span>
                <textarea
                  rows={4}
                  className="w-full resize-none rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
                  placeholder="¿En qué podemos ayudarte?"
                  required
                />
              </label>
  
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-md bg-brand-yellow px-4 py-2 text-sm font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/30"
                >
                  Enviar
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }
  