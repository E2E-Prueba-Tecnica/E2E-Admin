import { Card } from '../../../shared/components/Card.jsx';
import { BarChartHorizontal } from '../../../shared/charts/BarChartHorizontal.jsx';
import { EmptyState } from '../../../shared/components/StateNotice.jsx';
import { SERIES } from '../../../shared/charts/palette.js';

/**
 * Las dos listas de carreras, una al lado de la otra.
 *
 * Son medidas distintas y por eso van en colores distintos: azul es lo que hace
 * el estudiante —marcar interés, pedir el pénsum— y naranja es lo que propone
 * el algoritmo. Puestas juntas se puede ver lo interesante, que es dónde no
 * coinciden: una carrera que AstroBot recomienda mucho y nadie confirma es una
 * pista sobre el test, no sobre la carrera.
 *
 * Nunca comparten eje: son dos gráficas, cada una con su escala. Superpuestas
 * en un solo eje parecerían la misma magnitud medida dos veces.
 */
export const CareersSection = ({ topInterests, topRecommended }) => (
  <div className="grid gap-5 lg:grid-cols-2">
    <Card
      title="Carreras con más interés confirmado"
      subtitle="Marcadas por el estudiante o pedidas en pénsum"
    >
      {topInterests.length === 0 ? (
        <EmptyState>Nadie ha confirmado interés en una carrera todavía.</EmptyState>
      ) : (
        <BarChartHorizontal data={topInterests} color={SERIES.user} unit="estudiantes" />
      )}
    </Card>

    <Card
      title="Carreras más recomendadas por AstroBot"
      subtitle="Resultado del test de intereses"
    >
      {topRecommended.length === 0 ? (
        <EmptyState>Todavía no hay recomendaciones: nadie ha completado el test.</EmptyState>
      ) : (
        <BarChartHorizontal data={topRecommended} color={SERIES.bot} unit="veces" />
      )}
    </Card>
  </div>
);
