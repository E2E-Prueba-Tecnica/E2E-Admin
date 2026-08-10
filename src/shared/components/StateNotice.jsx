/**
 * Los tres estados que no son "aquí están los datos".
 *
 * Están juntos en un archivo porque son la misma pieza con distinto tono, y
 * separarlos solo repartiría el mismo maquetado en tres sitios.
 */

/** Hueco gris del tamaño aproximado de lo que va a aparecer. */
export const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse rounded-lg bg-line-soft ${className}`} />
);

/**
 * Aviso de error con reintento.
 *
 * El botón está aquí y no solo en la cabecera porque el error más probable es
 * que el servidor no esté levantado: quien lo arranca quiere reintentar desde
 * donde está mirando, sin buscar el botón al otro lado de la pantalla.
 */
export const ErrorNotice = ({ message, onRetry }) => (
  <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
    <p className="text-sm font-semibold text-rose-900">No se pudieron cargar los datos</p>
    <p className="mt-1 text-sm text-rose-800">{message}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-sm font-medium text-rose-900 transition-colors hover:bg-rose-100"
      >
        Reintentar
      </button>
    )}
  </div>
);

/**
 * Hueco cuando no hay nada que enseñar.
 *
 * Dice por qué está vacío en vez de dejar el espacio en blanco: sin base de
 * datos vacía y sin explicación, un panel en blanco parece un panel roto.
 */
export const EmptyState = ({ children }) => (
  <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-line px-6 text-center text-sm text-muted">
    {children}
  </div>
);
