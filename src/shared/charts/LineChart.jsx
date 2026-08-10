/**
 * Serie temporal con una o varias líneas.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * El original dibuja una sola serie; aquí entran varias, porque la pregunta del
 * panel no es "cuánta gente entró" sino "de la que entró, cuánta llegó al
 * final", y eso solo se ve con las dos curvas superpuestas.
 *
 * Todas las series comparten un único eje Y. Es deliberado: dos escalas
 * distintas en la misma caja permiten cruzar las líneas donde uno quiera y
 * convierten la gráfica en un argumento en vez de en un dato. Como aquí ambas
 * series cuentan personas, un solo eje es además lo natural.
 *
 * El tooltip se dispara por franja vertical y no por punto: en catorce días los
 * puntos quedan a pocos píxeles y acertarles con el ratón sería un juego de
 * puntería. Cada franja abarca hasta la mitad de la distancia con sus vecinas y
 * muestra todas las series de ese día a la vez.
 */
import { scaleTime, scaleLinear, max, line as d3Line, curveMonotoneX } from 'd3';
import { ClientTooltip, TooltipContent, TooltipTrigger } from './ClientTooltip.jsx';
import { integerTicks } from './ticks.js';

const formatDay = (date) =>
  date.toLocaleDateString('es-GT', { day: 'numeric', month: 'short' });

export const LineChart = ({ series, dates }) => {
  if (dates.length < 2) return null;

  const xScale = scaleTime()
    .domain([dates[0], dates[dates.length - 1]])
    .range([0, 100]);

  const highest = max(series.flatMap((entry) => entry.values)) || 1;
  const yScale = scaleLinear().domain([0, highest]).range([100, 0]);
  const ticks = integerTicks(yScale, 5);

  const buildPath = d3Line()
    .x((_, index) => xScale(dates[index]))
    .y((value) => yScale(value))
    .curve(curveMonotoneX);

  return (
    <div
      className="relative h-64 w-full"
      style={{
        '--marginTop': '6px',
        '--marginRight': '10px',
        /* Holgado por abajo a propósito: con menos, la fecha de la izquierda
           roza el "0" del eje Y y las dos cifras se leen como una sola. */
        '--marginBottom': '32px',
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

          {series.map((entry) => (
            <path
              key={entry.label}
              d={buildPath(entry.values)}
              fill="none"
              stroke={entry.color}
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {/* Puntos: sin ellos, un día suelto entre dos ceros es indistinguible
              de un pico de la curva.

              Son trazos de longitud cero con extremo redondeado, no `<circle>`.
              El lienzo va con `preserveAspectRatio="none"` para que la curva
              llene la tarjeta, así que un círculo saldría aplastado en óvalo;
              el grosor de trazo, en cambio, no se escala
              (`vectorEffect="non-scaling-stroke"`) y sale redondo siempre. */}
          {series.map((entry) =>
            entry.values.map((value, index) => (
              <path
                key={`${entry.label}-${index}`}
                d={`M ${xScale(dates[index])} ${yScale(value)} l 0.0001 0`}
                stroke={entry.color}
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            )),
          )}

          {/* Franjas invisibles que abren el tooltip del día */}
          {dates.map((date, index) => {
            const previous = index > 0 ? xScale(dates[index - 1]) : xScale(date);
            const next = index < dates.length - 1 ? xScale(dates[index + 1]) : xScale(date);
            const left = (previous + xScale(date)) / 2;
            const right = (xScale(date) + next) / 2;

            return (
              <ClientTooltip key={date.toISOString()}>
                <TooltipTrigger>
                  <g className="group/day">
                    <line
                      x1={xScale(date)}
                      x2={xScale(date)}
                      y1={0}
                      y2={100}
                      className="stroke-line opacity-0 transition-opacity group-hover/day:opacity-100"
                      strokeWidth={1}
                      vectorEffect="non-scaling-stroke"
                      style={{ pointerEvents: 'none' }}
                    />
                    <rect
                      x={left}
                      y={0}
                      width={Math.max(right - left, 0.5)}
                      height={100}
                      fill="transparent"
                      className="cursor-pointer"
                    />
                  </g>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="mb-1 text-sm font-medium">{formatDay(date)}</div>
                  {series.map((entry) => (
                    <div key={entry.label} className="flex items-center gap-2 text-sm text-ink-soft">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: entry.color }}
                      />
                      <span>{entry.label}</span>
                      <span className="tabular ml-auto font-medium text-ink">
                        {entry.values[index]}
                      </span>
                    </div>
                  ))}
                </TooltipContent>
              </ClientTooltip>
            );
          })}
        </svg>

        {/* Eje X: solo algunas fechas. Catorce etiquetas seguidas se pisan y
            dejan de leerse; la primera, la última y una de cada cuatro bastan
            para situar la curva en el calendario.

            La condición de distancia no sobra: con catorce días, la cuarta
            marca cae en el día 12 y la última en el 13, y las dos fechas se
            solapaban en pantalla. */}
        {dates.map((date, index) => {
          const isFirst = index === 0;
          const isLast = index === dates.length - 1;
          const tooCloseToLast = dates.length - 1 - index < 3;
          if (!isFirst && !isLast && (index % 4 !== 0 || tooCloseToLast)) return null;

          return (
            <div
              key={date.toISOString()}
              style={{
                left: `${xScale(date)}%`,
                top: '100%',
                transform: `translateX(${isFirst ? '0%' : isLast ? '-100%' : '-50%'})`,
              }}
              className="absolute translate-y-2.5 text-xs whitespace-nowrap text-muted"
            >
              {formatDay(date)}
            </div>
          );
        })}
      </div>
    </div>
  );
};
