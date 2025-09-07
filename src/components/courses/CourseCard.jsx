/* eslint-disable react/prop-types */
export default function CourseCard({
    image,
    title,
    description,
    onViewCourse,
    onViewCertificate,
  }) {
    return (
      <article className="group rounded-[14px] bg-white border border-slate-200 shadow-card overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
        {/* Media */}
        <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full grid place-items-center text-slate-300">
              <svg viewBox="0 0 24 24" className="h-10 w-10" fill="currentColor">
                <path d="M3 5h18v14H3z" />
              </svg>
            </div>
          )}
        </div>
  
        {/* Body */}
        <div className="p-5">
          <h3 className="text-[15px] md:text-[16px] font-semibold text-slate-900">
            {title}
          </h3>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
            {description}
          </p>
  
          {/* Actions */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              onClick={onViewCourse}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-green px-3 py-2 text-[13px] font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30"
            >
              <svg viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="currentColor">
                <path d="M12 5C5 5 2 12 2 12s3 7 10 7 10-7 10-7-3-7-10-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
              </svg>
              Ver Curso
            </button>
  
            <button
              onClick={onViewCertificate}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-yellow px-3 py-2 text-[13px] font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/30"
            >
              <svg viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="currentColor">
                <path d="M12 2a6 6 0 1 0 0 12A6 6 0 0 0 12 2zm-1 13-3 7 4-2 4 2-3-7h-2z"/>
              </svg>
              Ver Certificado
            </button>
          </div>
        </div>
      </article>
    );
  }
  