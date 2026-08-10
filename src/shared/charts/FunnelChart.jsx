/**
 * Embudo de conversión.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * Dos cambios respecto al original, los dos por el mismo motivo: el original
 * ordena las etapas de mayor a menor, y aquí eso destruiría el dato. Lo que se
 * lee en un embudo es *dónde* se cae la gente, y para eso las etapas tienen que
 * ir en el orden en que ocurren aunque una suba respecto a la anterior. El
 * segundo cambio es el alto: se calcula a partir del número de etapas en vez de
 * quedarse fijo en `h-72`, que recortaba la última barra en cuanto había más de
 * cinco.
 */

const BAR_HEIGHT = 56;
const GAP = 6;

export const FunnelChart = ({ data, colors }) => {
  const maxValue = Math.max(...data.map((entry) => entry.value), 1);
  const height = data.length * BAR_HEIGHT + (data.length - 1) * GAP;

  return (
    <div className="relative w-full" style={{ height: `${height}px` }}>
      {data.map((entry, index) => {
        /* El ancho es proporcional a la etapa más grande, que salvo sorpresa es
           la primera: así la barra de arriba llena la tarjeta y las demás se
           leen como fracción de ella de un vistazo. */
        const barWidth = (entry.value / maxValue) * 100;
        const share = maxValue > 0 ? Math.round((entry.value / maxValue) * 100) : 0;

        return (
          <div
            key={entry.key}
            className="absolute flex flex-col items-center justify-center rounded-lg px-3 text-center"
            style={{
              top: `${index * (BAR_HEIGHT + GAP)}px`,
              left: `${(100 - barWidth) / 2}%`,
              width: `${barWidth}%`,
              minWidth: '9rem',
              height: `${BAR_HEIGHT}px`,
              backgroundColor: colors[index % colors.length],
            }}
          >
            <span className="truncate text-[13px] font-semibold text-white">{entry.key}</span>
            <span className="tabular text-xs font-medium text-white/85">
              {entry.value} · {share}%
            </span>
          </div>
        );
      })}
    </div>
  );
};
