/**
 * Radar del perfil de intereses.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * El test mide catorce facetas con la misma escala de 1 a 5, y esa es
 * exactamente la situación en la que un radar dice algo que catorce barras no
 * dicen: la *forma* del polígono es el perfil del estudiante promedio, y un
 * bulto hacia un lado se ve antes de leer ninguna cifra.
 *
 * Dos cambios sobre el original. El primero: el radio se escala contra el
 * máximo posible (5) y no contra el máximo observado, porque con el máximo
 * observado la faceta más votada siempre toca el borde y el gráfico parece
 * idéntico tanto si la media es 4,8 como si es 2,1. El segundo: las etiquetas
 * se anclan según el lado en el que caen, para que las de la izquierda no se
 * metan dentro del polígono.
 */
import { scaleLinear, lineRadial, curveLinearClosed } from 'd3';

const RADIUS = 150;
const RINGS = 5;

export const RadarChart = ({ data, maxValue = 5, color }) => {
  const angleSlice = (Math.PI * 2) / data.length;
  const rScale = scaleLinear().domain([0, maxValue]).range([0, RADIUS]);

  const radarLine = lineRadial()
    .radius((entry) => rScale(entry.value))
    .angle((_, index) => index * angleSlice)
    .curve(curveLinearClosed);

  return (
    <div className="relative py-6">
      <svg
        viewBox={`0 0 ${RADIUS * 2} ${RADIUS * 2}`}
        className="mx-auto max-w-[22rem] overflow-visible"
      >
        <g transform={`translate(${RADIUS}, ${RADIUS})`}>
          {Array.from({ length: RINGS }, (_, index) => (
            <circle
              key={index}
              cx={0}
              cy={0}
              r={(RADIUS / RINGS) * (index + 1)}
              fill="none"
              className="stroke-line"
              strokeWidth="1"
            />
          ))}

          {data.map((entry, index) => (
            <line
              key={entry.topic}
              x1={0}
              y1={0}
              x2={RADIUS * Math.cos(angleSlice * index - Math.PI / 2)}
              y2={RADIUS * Math.sin(angleSlice * index - Math.PI / 2)}
              className="stroke-line"
              strokeWidth="1"
            />
          ))}

          <path d={radarLine(data) ?? ''} fill={color} fillOpacity={0.22} stroke={color} strokeWidth="2" />

          {data.map((entry, index) => {
            const angle = angleSlice * index - Math.PI / 2;
            const x = (RADIUS + 14) * Math.cos(angle);
            const y = (RADIUS + 14) * Math.sin(angle);
            /* Casi vertical (arriba o abajo) se centra; en los lados se ancla
               hacia fuera para que el texto huya del polígono, no lo invada. */
            const anchor = Math.abs(x) < 12 ? 'middle' : x > 0 ? 'start' : 'end';

            return (
              <text
                key={entry.topic}
                x={x}
                y={y}
                textAnchor={anchor}
                dominantBaseline="middle"
                fontSize="11"
                className="fill-ink-soft"
              >
                {entry.topic}
              </text>
            );
          })}

          {/* Puntos del vértice: fijan dónde cae exactamente cada faceta cuando
              dos contiguas tienen valores parecidos y el lado sale casi recto. */}
          {data.map((entry, index) => {
            const angle = angleSlice * index - Math.PI / 2;
            return (
              <circle
                key={`${entry.topic}-dot`}
                cx={rScale(entry.value) * Math.cos(angle)}
                cy={rScale(entry.value) * Math.sin(angle)}
                r={3}
                fill={color}
                stroke="#ffffff"
                strokeWidth={1.5}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
};
