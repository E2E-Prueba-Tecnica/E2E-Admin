/**
 * Barras horizontales, para rankings de etiquetas largas.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * Horizontal y no vertical porque lo que se ordena aquí son nombres de carreras
 * de cincuenta caracteres: en vertical habría que girarlos 45° y dejarían de
 * leerse. En horizontal cada nombre ocupa su propia línea, recta.
 *
 * Cambio importante sobre el original: el ancho reservado a las etiquetas está
 * acotado. El original lo deriva del nombre más largo (`longestWord * 7`), y
 * con estos nombres eso se comía la mitad de la tarjeta y dejaba las barras sin
 * sitio. Aquí se recorta la etiqueta y se pone el nombre completo en el tooltip.
 */
import { scaleBand, scaleLinear, max } from 'd3';
import { ClientTooltip, TooltipContent, TooltipTrigger } from './ClientTooltip.jsx';
import { integerTicks } from './ticks.js';

const LABEL_WIDTH = 170;
const LABEL_CHARS = 26;

const shorten = (text) =>
  text.length > LABEL_CHARS ? `${text.slice(0, LABEL_CHARS - 1).trimEnd()}…` : text;

export const BarChartHorizontal = ({ data, color, unit = '' }) => {
  const rowHeight = 34;

  const yScale = scaleBand()
    .domain(data.map((entry) => entry.key))
    .range([0, 100])
    .padding(0.28);

  const xScale = scaleLinear()
    .domain([0, max(data.map((entry) => entry.value)) || 1])
    .range([0, 100]);

  const ticks = integerTicks(xScale, 4);

  return (
    <div
      className="relative w-full"
      style={{
        height: `${data.length * rowHeight + 24}px`,
        '--marginTop': '0px',
        '--marginRight': '32px',
        '--marginBottom': '22px',
        '--marginLeft': `${LABEL_WIDTH}px`,
      }}
    >
      {/* Área de trazado */}
      <div
        className="absolute inset-0 z-10 h-[calc(100%-var(--marginTop)-var(--marginBottom))]
          w-[calc(100%-var(--marginLeft)-var(--marginRight))]
          translate-x-[var(--marginLeft)] translate-y-[var(--marginTop)] overflow-visible"
      >
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {ticks.map((value) => (
            <line
              key={value}
              x1={xScale(value)}
              x2={xScale(value)}
              y1={0}
              y2={100}
              className="stroke-line"
              strokeDasharray="5,5"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {data.map((entry) => (
          <ClientTooltip key={entry.key}>
            <TooltipTrigger as="div">
              <div
                style={{
                  left: 0,
                  top: `${yScale(entry.key)}%`,
                  width: `${xScale(entry.value)}%`,
                  height: `${yScale.bandwidth()}%`,
                  borderRadius: '0 4px 4px 0',
                  backgroundColor: color,
                }}
                className="absolute transition-opacity hover:opacity-80"
              />
            </TooltipTrigger>
            <TooltipContent>
              <div className="max-w-64 text-sm font-medium">{entry.key}</div>
              <div className="tabular text-sm text-ink-soft">
                {entry.value} {unit}
              </div>
            </TooltipContent>
          </ClientTooltip>
        ))}

        {/* Valor al final de cada barra: leer la cifra exacta no debería
            obligar a apuntar con el ratón ni a estimarla contra la cuadrícula. */}
        {data.map((entry) => (
          <div
            key={entry.key}
            style={{
              left: `${xScale(entry.value)}%`,
              top: `${yScale(entry.key) + yScale.bandwidth() / 2}%`,
            }}
            className="tabular absolute z-20 -translate-y-1/2 translate-x-2 text-xs font-semibold text-ink-soft"
          >
            {entry.value}
          </div>
        ))}

        {/* Eje X */}
        {ticks.map((value) => (
          <div
            key={value}
            style={{ left: `${xScale(value)}%`, top: '100%' }}
            className="tabular absolute -translate-x-1/2 translate-y-1 text-xs text-muted"
          >
            {value}
          </div>
        ))}
      </div>

      {/* Etiquetas */}
      <div
        className="h-[calc(100%-var(--marginTop)-var(--marginBottom))] w-[var(--marginLeft)]
          translate-y-[var(--marginTop)] overflow-visible"
      >
        {data.map((entry) => (
          /* El ancho va en línea y no en una clase: `w-[var(--marginLeft)]`
             dejaría la etiqueta pegada a la barra, y hay que descontarle el
             carril de aire que las separa. */
          <span
            key={entry.key}
            title={entry.key}
            style={{
              left: 0,
              top: `${yScale(entry.key) + yScale.bandwidth() / 2}%`,
              width: `${LABEL_WIDTH - 12}px`,
            }}
            className="absolute -translate-y-1/2 text-right text-xs text-ink-soft"
          >
            {shorten(entry.key)}
          </span>
        ))}
      </div>
    </div>
  );
};
