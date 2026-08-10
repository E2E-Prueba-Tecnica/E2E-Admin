/**
 * Barras verticales.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * La técnica del original es la que se conserva: el área de trazado es un `div`
 * posicionado con variables CSS de margen, las barras son `div`s en porcentajes
 * y d3 solo calcula las escalas. Nada de esto necesita medir el DOM, así que la
 * gráfica es correcta ya en el primer render y no parpadea al montarse.
 *
 * Cambios: los datos y los colores entran por props, el relleno de barras
 * vacías del original desaparece —aquí las categorías son fijas— y las marcas
 * del eje Y se redondean a enteros (ver ticks.js).
 */
import { scaleBand, scaleLinear, max } from 'd3';
import { ClientTooltip, TooltipContent, TooltipTrigger } from './ClientTooltip.jsx';
import { integerTicks } from './ticks.js';

export const BarChartVertical = ({ data, colors, unit = '' }) => {
  const xScale = scaleBand()
    .domain(data.map((entry) => entry.key))
    .range([0, 100])
    .padding(0.3);

  /* El techo del eje nunca es cero: con todos los valores a cero, `range` se
     volvería degenerado y las barras se dibujarían con altura infinita. */
  const yScale = scaleLinear()
    .domain([0, max(data.map((entry) => entry.value)) || 1])
    .range([100, 0]);

  const ticks = integerTicks(yScale, 5);

  return (
    <div
      className="relative h-64 w-full"
      style={{
        '--marginTop': '6px',
        '--marginRight': '4px',
        '--marginBottom': '28px',
        '--marginLeft': '28px',
      }}
    >
      {/* Eje Y */}
      <div
        className="absolute inset-0 h-[calc(100%-var(--marginTop)-var(--marginBottom))]
          w-[var(--marginLeft)] translate-y-[var(--marginTop)] overflow-visible"
      >
        {ticks.map((value) => (
          <div
            key={value}
            style={{ top: `${yScale(value)}%` }}
            className="tabular absolute w-full -translate-y-1/2 pr-2 text-right text-xs text-muted"
          >
            {value}
          </div>
        ))}
      </div>

      {/* Área de trazado */}
      <div
        className="absolute inset-0 h-[calc(100%-var(--marginTop)-var(--marginBottom))]
          w-[calc(100%-var(--marginLeft)-var(--marginRight))]
          translate-x-[var(--marginLeft)] translate-y-[var(--marginTop)] overflow-visible"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" preserveAspectRatio="none">
          {ticks.map((value) => (
            <line
              key={value}
              x1={0}
              x2={100}
              y1={yScale(value)}
              y2={yScale(value)}
              className="stroke-line"
              strokeDasharray="5,5"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* Barras */}
        {data.map((entry, index) => (
          <ClientTooltip key={entry.key}>
            <TooltipTrigger as="div">
              <div
                style={{
                  width: `${xScale.bandwidth()}%`,
                  height: `${yScale(0) - yScale(entry.value)}%`,
                  marginLeft: `${xScale(entry.key)}%`,
                  borderRadius: '4px 4px 0 0',
                  backgroundColor: colors[index % colors.length],
                }}
                className="absolute bottom-0 transition-opacity hover:opacity-80"
              />
            </TooltipTrigger>
            <TooltipContent>
              <div className="text-sm font-medium">{entry.key}</div>
              <div className="tabular text-sm text-ink-soft">
                {entry.value} {unit}
              </div>
            </TooltipContent>
          </ClientTooltip>
        ))}

        {/* Etiquetas del eje X */}
        {data.map((entry) => (
          <div
            key={entry.key}
            style={{ left: `${xScale(entry.key) + xScale.bandwidth() / 2}%`, top: '100%' }}
            className="absolute -translate-x-1/2 translate-y-1.5 whitespace-nowrap text-xs text-ink-soft"
          >
            {entry.key}
          </div>
        ))}
      </div>
    </div>
  );
};
