import { useDashboardStats } from '../hooks/useDashboardStats.js';
import { KpiGrid } from '../components/KpiGrid.jsx';
import { FunnelSection } from '../components/FunnelSection.jsx';
import { ActivitySection } from '../components/ActivitySection.jsx';
import { SatisfactionSection } from '../components/SatisfactionSection.jsx';
import { CareersSection } from '../components/CareersSection.jsx';
import { FacetSection } from '../components/FacetSection.jsx';
import { CommentsSection } from '../components/CommentsSection.jsx';
import { ErrorNotice, Skeleton } from '../../../shared/components/StateNotice.jsx';

const updatedFormatter = new Intl.DateTimeFormat('es-GT', {
  hour: '2-digit',
  minute: '2-digit',
});

const LoadingSkeleton = () => (
  <div className="space-y-5">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} className="h-32" />
      ))}
    </div>
    <div className="grid gap-5 lg:grid-cols-2">
      <Skeleton className="h-80" />
      <Skeleton className="h-80" />
    </div>
  </div>
);

/**
 * La página de estadísticas.
 *
 * Pide los datos una sola vez y los reparte: todas las gráficas salvo la de
 * comentarios salen de la misma respuesta, así que traerla una vez evita que
 * seis tarjetas enseñen seis fotos distintas de la base de datos tomadas con
 * medio segundo de diferencia.
 *
 * Los comentarios son la excepción y piden lo suyo por su cuenta, porque tienen
 * paginación: cambiar de página no debería recalcular todo el panel.
 *
 * El orden de las secciones va de lo general a lo particular —cifras, embudo,
 * cuándo, cómo de bien, sobre qué, y por último lo que dijeron— para que se
 * pueda parar de leer en cualquier punto y haberse llevado ya lo importante.
 */
export const DashboardView = () => {
  const { status, data, error, reload } = useDashboardStats();

  if (status === 'error') {
    return <ErrorNotice message={error} onRetry={reload} />;
  }

  if (!data) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">Estadísticas de leads</h1>
          <p className="mt-0.5 text-sm text-muted">
            Todo lo que dejó cada estudiante que habló con AstroBot.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="tabular text-xs text-muted">
            Actualizado a las {updatedFormatter.format(new Date(data.generatedAt))}
          </span>
          <button
            type="button"
            onClick={reload}
            disabled={status === 'refreshing'}
            className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-line-soft disabled:opacity-50"
          >
            {status === 'refreshing' ? 'Actualizando…' : 'Actualizar'}
          </button>
        </div>
      </div>

      <KpiGrid totals={data.totals} rates={data.rates} satisfaction={data.satisfaction} />

      <FunnelSection funnel={data.funnel} stages={data.stages} />

      <ActivitySection timeline={data.timeline} />

      <SatisfactionSection satisfaction={data.satisfaction} ratedShare={data.rates.rated} />

      <CareersSection topInterests={data.topInterests} topRecommended={data.topRecommended} />

      <FacetSection facets={data.facets} />

      <CommentsSection />
    </div>
  );
};
