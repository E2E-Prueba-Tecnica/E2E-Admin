import { Card } from '../../../shared/components/Card.jsx';
import { FunnelChart } from '../../../shared/charts/FunnelChart.jsx';
import { DonutChart } from '../../../shared/charts/DonutChart.jsx';
import { Legend } from './Legend.jsx';
import { ORDINAL_RAMP, rampOf } from '../../../shared/charts/palette.js';

/**
 * El embudo, contado de las dos maneras que hacen falta.
 *
 * A la izquierda, acumulado: cuánta gente llegó a cada etapa. Responde "¿dónde
 * se cae la gente?".
 *
 * A la derecha, excluyente: cada estudiante cuenta una sola vez, en lo más
 * lejos que llegó. Responde "¿en qué se quedó cada quien?", que no se puede
 * sacar restando etapas del acumulado —quien ya sabe qué carrera quiere se
 * salta el test y aun así pide el pénsum, así que las etapas no se contienen
 * unas a otras y la resta daría negativos—.
 */
export const FunnelSection = ({ funnel, stages }) => {
  const total = stages.reduce((sum, stage) => sum + stage.value, 0);
  /* De oscuro a claro: el tono más intenso para quien llegó más lejos, que es
     lo que se busca al mirar el anillo. */
  const stageColors = rampOf(stages.length).slice().reverse();

  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
      <Card
        title="Embudo de conversión"
        subtitle="Cuántos usuarios alcanzaron cada etapa, sobre el total que dio su nombre"
      >
        <FunnelChart data={funnel} colors={ORDINAL_RAMP} />
      </Card>

      <Card
        title="¿Hasta dónde llegó cada usuario?"
        subtitle="Cada estudiante cuenta una sola vez, en su etapa más avanzada"
      >
        {total === 0 ? (
          <div className="flex h-56 items-center justify-center text-sm text-muted">
            Sin usuarios registrados todavía.
          </div>
        ) : (
          <>
            <DonutChart
              data={stages}
              colors={stageColors}
              centerLabel="usuarios"
              centerValue={total}
            />
            <Legend
              className="mt-5 justify-center"
              items={stages.map((stage, index) => ({
                label: stage.key,
                value: stage.value,
                color: stageColors[index],
              }))}
            />
          </>
        )}
      </Card>
    </div>
  );
};
