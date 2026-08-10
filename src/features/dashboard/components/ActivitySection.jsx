import { Card } from '../../../shared/components/Card.jsx';
import { LineChart } from '../../../shared/charts/LineChart.jsx';
import { Legend } from './Legend.jsx';
import { SERIES } from '../../../shared/charts/palette.js';

/**
 * Actividad de los últimos catorce días.
 *
 * Tres series en el mismo eje —y no tres gráficas— porque la pregunta es cómo
 * se relacionan: lo que importa no es cuánta gente entró un martes, sino cuánta
 * de la que entró ese martes llegó hasta el pénsum. Con las curvas separadas
 * habría que comparar de memoria.
 *
 * Las tres cuentan personas por día, así que comparten escala sin trampa. Si
 * alguna vez se añade una serie en otra unidad —minutos, porcentaje—, no va
 * aquí: va en su propia tarjeta.
 */
export const ActivitySection = ({ timeline }) => {
  const dates = timeline.map((day) => new Date(`${day.date}T00:00:00`));

  const series = [
    { label: 'Usuarios nuevos', color: SERIES.user, values: timeline.map((day) => day.leads) },
    { label: 'Tests completados', color: SERIES.test, values: timeline.map((day) => day.completed) },
    { label: 'Pénsums pedidos', color: SERIES.bot, values: timeline.map((day) => day.pensums) },
  ];

  const busiest = timeline.reduce((sum, day) => sum + day.leads, 0);

  return (
    <Card
      title="Actividad de los últimos 14 días"
      subtitle={`${busiest} usuario${busiest === 1 ? '' : 's'} en el periodo`}
    >
      <Legend
        className="mb-3"
        items={series.map((entry) => ({ label: entry.label, color: entry.color }))}
      />
      <LineChart series={series} dates={dates} />
    </Card>
  );
};
