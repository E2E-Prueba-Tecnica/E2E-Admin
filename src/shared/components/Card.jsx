/**
 * Tarjeta: el envoltorio de cada bloque del panel.
 *
 * Título, subtítulo y contenido van juntos aquí y no sueltos en cada sección
 * para que todas las tarjetas tengan el mismo aire por dentro. Cuando cada
 * bloque se maqueta por su cuenta, los márgenes empiezan a discrepar en dos
 * píxeles y la rejilla deja de leerse como una rejilla.
 */
export const Card = ({ title, subtitle, action, children, className = '' }) => (
  <section
    className={`rounded-xl border border-line bg-surface p-5 shadow-sm shadow-slate-900/[0.03] ${className}`}
  >
    {(title || action) && (
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          {title && <h2 className="text-sm font-semibold text-ink">{title}</h2>}
          {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
        </div>
        {action}
      </header>
    )}
    {children}
  </section>
);
