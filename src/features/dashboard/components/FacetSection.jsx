import { Card } from '../../../shared/components/Card.jsx';
import { RadarChart } from '../../../shared/charts/RadarChart.jsx';
import { EmptyState } from '../../../shared/components/StateNotice.jsx';
import { FACETS, MAX_SCORE } from '../data/facets.js';
import { SERIES } from '../../../shared/charts/palette.js';

/**
 * Perfil medio de intereses: qué le gusta a quien pasa por AstroBot.
 *
 * Un radar y no catorce barras porque lo que se busca aquí es la *forma*. Con
 * catorce barras se ve qué faceta gana; con el polígono se ve de un vistazo si
 * el público se inclina entero hacia lo técnico o si está repartido, que es la
 * pregunta que de verdad se hace quien mira esta tarjeta.
 *
 * Al lado va la lista ordenada, porque el radar es bueno para la forma y malo
 * para el valor exacto: comparar dos radios parecidos a ojo no funciona. Las
 * dos piezas responden preguntas distintas sobre los mismos datos.
 */
export const FacetSection = ({ facets }) => {
  const answered = facets.some((facet) => facet.count > 0);

  const data = facets.map((facet) => ({
    topic: FACETS[facet.index]?.short ?? `#${facet.index + 1}`,
    label: FACETS[facet.index]?.label ?? `Pregunta ${facet.index + 1}`,
    value: facet.average,
  }));

  const ranked = [...data].sort((a, b) => b.value - a.value);

  return (
    <Card
      title="Perfil de intereses del público"
      subtitle={`Nota media por faceta, de 1 a ${MAX_SCORE}, sobre quienes contestaron el test`}
    >
      {!answered ? (
        <EmptyState>Nadie ha contestado el test todavía.</EmptyState>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <RadarChart data={data} maxValue={MAX_SCORE} color={SERIES.user} />

          <ol className="admin-scroll grid max-h-72 grid-cols-1 gap-x-6 gap-y-1 overflow-y-auto pr-2 sm:grid-cols-2 lg:grid-cols-1">
            {ranked.map((facet, index) => (
              <li
                key={facet.topic}
                className="flex items-baseline gap-2 border-b border-line-soft py-1 text-xs last:border-0"
              >
                <span className="tabular w-4 shrink-0 text-muted">{index + 1}</span>
                <span className="truncate text-ink-soft" title={facet.label}>
                  {facet.topic}
                </span>
                <span className="tabular ml-auto font-semibold text-ink">
                  {facet.value.toFixed(1)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </Card>
  );
};
