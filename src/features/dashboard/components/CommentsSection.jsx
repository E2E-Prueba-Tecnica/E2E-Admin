import { Card } from '../../../shared/components/Card.jsx';
import { EmptyState, ErrorNotice, Skeleton } from '../../../shared/components/StateNotice.jsx';
import { Pagination } from './Pagination.jsx';
import { useComments, PAGE_SIZE } from '../hooks/useComments.js';

const dateFormatter = new Intl.DateTimeFormat('es-GT', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

/**
 * Nota en estrellas.
 *
 * Se dibujan las cinco, no solo las llenas: sin las vacías al lado no se sabe
 * si un ★★★ es una nota sobre cinco o sobre tres.
 */
const Stars = ({ score }) => (
  <span className="text-sm" title={`${score} de 5`} aria-label={`${score} de 5`}>
    <span className="text-amber-500">{'★'.repeat(score)}</span>
    <span className="text-line">{'★'.repeat(5 - score)}</span>
  </span>
);

const CommentCard = ({ comment }) => (
  <article className="rounded-lg border border-line bg-canvas/60 p-4">
    <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-sm font-semibold text-ink">{comment.userName}</span>
      {comment.satisfaction !== null && <Stars score={comment.satisfaction} />}
      <span className="tabular ml-auto text-xs text-muted">
        {dateFormatter.format(new Date(comment.createdAt))}
      </span>
    </header>

    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{comment.comment}</p>

    {comment.careers.length > 0 && (
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {comment.careers.map((career) => (
          <li
            key={career}
            className="rounded-full border border-brand-soft bg-brand-soft px-2.5 py-0.5 text-xs text-brand-deep"
          >
            {career}
          </li>
        ))}
      </ul>
    )}
  </article>
);

/**
 * Todos los comentarios, de cinco en cinco.
 *
 * Es la única sección con estado propio y por eso pide sus datos por su cuenta
 * en lugar de recibirlos de la vista: cambiar de página no debería obligar a
 * recalcular todas las estadísticas del panel, ni al revés.
 */
export const CommentsSection = () => {
  const { status, items, total, totalPages, page, error, goTo, reload } = useComments();

  return (
    <Card
      title="Comentarios de los estudiantes"
      subtitle={
        total > 0
          ? `${total} comentario${total === 1 ? '' : 's'} · página ${page} de ${totalPages}`
          : 'Lo que escribieron al despedirse de AstroBot'
      }
    >
      {status === 'error' && <ErrorNotice message={error} onRetry={reload} />}

      {status !== 'error' && items.length === 0 && status === 'loading' && (
        <div className="space-y-3">
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <Skeleton key={index} className="h-24 w-full" />
          ))}
        </div>
      )}

      {status !== 'error' && items.length === 0 && status === 'ready' && (
        <EmptyState>
          Todavía nadie ha dejado un comentario. Aparecerán aquí en cuanto alguien termine la
          conversación con AstroBot.
        </EmptyState>
      )}

      {items.length > 0 && (
        <>
          {/* Durante la carga la lista se atenúa en vez de desaparecer: así la
              tarjeta no cambia de alto y los botones no se van de debajo del
              cursor justo cuando alguien iba a pulsar la página siguiente. */}
          <div
            className={`space-y-3 transition-opacity ${status === 'loading' ? 'opacity-40' : 'opacity-100'}`}
          >
            {items.map((comment) => (
              <CommentCard key={comment.id} comment={comment} />
            ))}
          </div>

          <div className="mt-5">
            <Pagination page={page} totalPages={totalPages} onChange={goTo} />
          </div>
        </>
      )}
    </Card>
  );
};
