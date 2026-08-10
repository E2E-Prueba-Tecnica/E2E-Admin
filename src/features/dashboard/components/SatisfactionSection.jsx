import { Card } from '../../../shared/components/Card.jsx';
import { BarChartVertical } from '../../../shared/charts/BarChartVertical.jsx';
import { rampOf } from '../../../shared/charts/palette.js';

/**
 * Satisfacción: el índice y, al lado, de qué está hecho.
 *
 * Las dos cosas juntas porque una media sola engaña. Un 3 de 5 puede ser "a
 * todo el mundo le pareció regular" o "a la mitad le encantó y a la otra mitad
 * le pareció pésimo", y son dos problemas distintos con dos soluciones
 * distintas. El reparto de notas es lo que las separa.
 *
 * Las cinco barras usan la rampa de un solo matiz y no cinco colores: las notas
 * tienen orden, y el orden se lee mejor en la claridad que en el tono.
 */
export const SatisfactionSection = ({ satisfaction, ratedShare }) => {
  const colors = rampOf(5);

  const data = satisfaction.distribution.map((entry) => ({
    key: '★'.repeat(entry.score),
    value: entry.count,
  }));

  return (
    <Card
      title="Índice de satisfacción"
      subtitle={`${satisfaction.count} calificación${satisfaction.count === 1 ? '' : 'es'} · ${ratedShare}% de los usuarios calificó`}
    >
      {satisfaction.count === 0 ? (
        <div className="flex h-56 items-center justify-center text-sm text-muted">
          Nadie ha calificado el servicio todavía.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="sm:pr-6 sm:border-r sm:border-line">
            <p className="tabular text-5xl leading-none font-semibold text-ink">
              {satisfaction.index}
              <span className="text-2xl font-medium text-muted">%</span>
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              Media de <span className="tabular font-semibold text-ink">{satisfaction.average}</span>{' '}
              sobre 5
            </p>
            <dl className="mt-4 space-y-1 text-xs text-ink-soft">
              <div className="flex gap-2">
                <dt>Contentos (4-5★)</dt>
                <dd className="tabular font-semibold text-ink">{satisfaction.promoters}</dd>
              </div>
              <div className="flex gap-2">
                <dt>Descontentos (1-2★)</dt>
                <dd className="tabular font-semibold text-ink">{satisfaction.detractors}</dd>
              </div>
            </dl>
          </div>

          <BarChartVertical data={data} colors={colors} unit="calificaciones" />
        </div>
      )}
    </Card>
  );
};
