/**
 * Embudo de conversión.
 *
 * Adaptado de Rosen Charts (MIT) — ver ROSEN-CHARTS-LICENSE.md.
 *
 * Tres cambios respecto al original. Los dos primeros van juntos: el original
 * ordena las etapas de mayor a menor, y aquí eso destruiría el dato. Lo que se
 * lee en un embudo es *dónde* se cae la gente, y para eso las etapas tienen que
 * ir en el orden en que ocurren aunque una suba respecto a la anterior. Y el
 * original mide cada barra en absoluto sobre un alto fijo, que recortaba la
 * última en cuanto había más de cinco etapas; aquí cada barra es una fila de una
 * columna flex, así que el alto sale del contenido.
 *
 * El tercero es de dónde vive el texto, y es lo que decide si el gráfico dice
 * algo en un móvil. Con el nombre de la etapa dentro de la barra, la barra no
 * puede bajar de lo que mida ese nombre, y ese mínimo se come el dato: en 375 px
 * las tres últimas etapas —48%, 37% y 33%— topaban todas contra él y salían
 * exactamente igual de anchas, que es justo lo contrario de lo que un embudo
 * tiene que enseñar. Así que en móvil el texto sale fuera, encima de la barra:
 * sin nada dentro, la barra puede medir lo que de verdad mide y las etapas
 * vuelven a distinguirse. De `sm` en adelante hay ancho de sobra para el nombre
 * dentro y se mantiene la barra rotulada, que es más compacta.
 */

export const FunnelChart = ({ data, colors }) => {
  const maxValue = Math.max(...data.map((entry) => entry.value), 1);

  return (
    <div className="flex w-full flex-col gap-3 sm:gap-1.5">
      {data.map((entry, index) => {
        /* El ancho es proporcional a la etapa más grande, que salvo sorpresa es
           la primera: así la barra de arriba llena la tarjeta y las demás se
           leen como fracción de ella de un vistazo. */
        const barWidth = (entry.value / maxValue) * 100;
        const share = maxValue > 0 ? Math.round((entry.value / maxValue) * 100) : 0;

        return (
          <div key={entry.key}>
            <p className="mb-1 text-center text-xs sm:hidden">
              <span className="font-semibold text-ink">{entry.key}</span>{' '}
              <span className="tabular text-muted">
                {entry.value} · {share}%
              </span>
            </p>

            {/* La barra va centrada por la fila y no por un `left` calculado:
                cuando el ancho proporcional cae por debajo del mínimo, un `left`
                proporcional deja la barra descuadrada respecto a las de arriba.
                El mínimo de móvil es solo para que una etapa casi vacía siga
                siendo visible; el de escritorio es el que hace sitio al texto, y
                se topa al 100% por si la tarjeta llegara a ser más estrecha. */}
            <div className="flex justify-center">
              <div
                className="flex h-7 min-w-1 flex-col items-center justify-center rounded-md text-center sm:h-auto sm:min-h-14 sm:min-w-[min(9rem,100%)] sm:rounded-lg sm:px-3 sm:py-2"
                style={{
                  width: `${barWidth}%`,
                  backgroundColor: colors[index % colors.length],
                }}
              >
                <span className="hidden text-[13px] leading-tight font-semibold break-words text-white sm:block">
                  {entry.key}
                </span>
                <span className="tabular hidden text-xs font-medium text-white/85 sm:block">
                  {entry.value} · {share}%
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
