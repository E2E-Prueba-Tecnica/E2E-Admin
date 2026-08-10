/**
 * Paginador de los comentarios.
 *
 * Números y no solo "anterior / siguiente": con las flechas a secas no hay
 * forma de saber si quedan dos páginas o cuarenta, ni de volver a la que se
 * estaba mirando hace un momento.
 *
 * Cuando hay muchas páginas se muestra una ventana alrededor de la actual, con
 * la primera y la última siempre presentes. Pintarlas todas rompería la línea
 * en cuanto haya unas decenas de comentarios, y la primera y la última son las
 * dos que de verdad se buscan a mano.
 */

const WINDOW = 1;

const buildPages = (current, total) => {
  const pages = new Set([1, total]);
  for (let offset = -WINDOW; offset <= WINDOW; offset++) {
    const page = current + offset;
    if (page >= 1 && page <= total) pages.add(page);
  }

  /* Los huecos se marcan con `null` para dibujar el "…" sin confundirlo con un
     número de página real. */
  const ordered = [...pages].sort((a, b) => a - b);
  return ordered.flatMap((page, index) =>
    index > 0 && page - ordered[index - 1] > 1 ? [null, page] : [page],
  );
};

const buttonStyle =
  'min-w-8 rounded-lg border px-2.5 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40';

export const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center gap-1.5" aria-label="Páginas de comentarios">
      <button
        type="button"
        className={`${buttonStyle} border-line bg-surface text-ink-soft hover:bg-line-soft`}
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
      >
        ‹
      </button>

      {buildPages(page, totalPages).map((entry, index) =>
        entry === null ? (
          <span key={`gap-${index}`} className="px-1 text-sm text-muted">
            …
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            aria-current={entry === page ? 'page' : undefined}
            className={
              entry === page
                ? `${buttonStyle} tabular border-brand bg-brand text-white`
                : `${buttonStyle} tabular border-line bg-surface text-ink-soft hover:bg-line-soft`
            }
            onClick={() => onChange(entry)}
          >
            {entry}
          </button>
        ),
      )}

      <button
        type="button"
        className={`${buttonStyle} border-line bg-surface text-ink-soft hover:bg-line-soft`}
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
      >
        ›
      </button>
    </nav>
  );
};
