/**
 * Anillo con cifra en el centro.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * Anillo y no tarta porque el agujero es útil: ahí va el total, que es la cifra
 * que más se mira, y de paso quita el centro —la zona donde peor se comparan
 * ángulos— sin perder nada.
 *
 * Del original se conserva el truco del `clipPath`: el borde claro se dibuja
 * grueso y se recorta contra la propia forma del arco, así queda un filo fino y
 * limpio por dentro en vez de un contorno que se come el sector.
 *
 * Cambios: datos, colores y textos del centro entran por props, y las etiquetas
 * de dentro muestran el porcentaje en lugar del nombre. Los nombres de las
 * etapas del embudo no caben en un sector, así que la identidad la lleva la
 * leyenda de al lado.
 */
import { pie, arc } from 'd3';
import { ClientTooltip, TooltipContent, TooltipTrigger } from './ClientTooltip.jsx';

const RADIUS = 420;
const GAP = 0.012;
const LIGHT_STROKE = 10;
/* Por debajo de este ángulo el porcentaje no cabe dentro del sector. */
const MIN_LABEL_ANGLE = 26;

export const DonutChart = ({ data, colors, centerLabel, centerValue }) => {
  const total = data.reduce((sum, entry) => sum + entry.value, 0);
  const slices = data.filter((entry) => entry.value > 0);

  const pieLayout = pie()
    .value((entry) => entry.value)
    .padAngle(GAP)
    /* Sin `sortValues` d3 reordena los sectores de mayor a menor y el color
       dejaría de corresponder con el orden de la leyenda. */
    .sortValues(null);

  const innerRadius = RADIUS / 1.625;
  const arcGenerator = arc()
    .innerRadius(innerRadius)
    .outerRadius(RADIUS)
    .cornerRadius(LIGHT_STROKE + 2);

  const arcClip = arc()
    .innerRadius(innerRadius + LIGHT_STROKE / 2)
    .outerRadius(RADIUS)
    .cornerRadius(LIGHT_STROKE + 2);

  const labelRadius = RADIUS * 0.82;
  const arcLabel = arc().innerRadius(labelRadius).outerRadius(labelRadius);

  const arcs = pieLayout(slices);
  const angleOf = (slice) => ((slice.endAngle - slice.startAngle) * 180) / Math.PI;

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="tabular text-4xl font-semibold text-ink">{centerValue}</p>
          <p className="text-xs tracking-wide text-muted uppercase">{centerLabel}</p>
        </div>
      </div>

      <svg
        viewBox={`-${RADIUS} -${RADIUS} ${RADIUS * 2} ${RADIUS * 2}`}
        className="mx-auto max-w-[15rem] overflow-visible"
      >
        {arcs.map((slice, index) => (
          <clipPath key={`clip-${slice.data.key}`} id={`donut-clip-${index}`}>
            <path d={arcClip(slice)} />
          </clipPath>
        ))}

        {arcs.map((slice, index) => {
          const centroid = arcLabel.centroid(slice);
          const share = total > 0 ? Math.round((slice.data.value / total) * 100) : 0;

          return (
            <ClientTooltip key={slice.data.key}>
              <TooltipTrigger>
                <g clipPath={`url(#donut-clip-${index})`}>
                  <path
                    d={arcGenerator(slice)}
                    fill={colors[index % colors.length]}
                    /* Blanco translúcido: separa los sectores contiguos con el
                       color de la tarjeta sin tener que saber cuál es. */
                    stroke="#ffffff55"
                    strokeWidth={LIGHT_STROKE}
                    className="transition-opacity hover:opacity-85"
                  />
                </g>

                {angleOf(slice) > MIN_LABEL_ANGLE && (
                  <text
                    transform={`translate(${centroid})`}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={44}
                    fontWeight={600}
                    fill="#ffffff"
                    className="pointer-events-none"
                  >
                    {share}%
                  </text>
                )}
              </TooltipTrigger>
              <TooltipContent>
                <div className="text-sm font-medium">{slice.data.key}</div>
                <div className="tabular text-sm text-ink-soft">
                  {slice.data.value} · {share}%
                </div>
              </TooltipContent>
            </ClientTooltip>
          );
        })}
      </svg>
    </div>
  );
};
