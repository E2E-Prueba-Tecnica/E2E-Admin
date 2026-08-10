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
 * Tres cambios sobre el original. El primero: el radio se escala contra el
 * máximo posible (5) y no contra el máximo observado, porque con el máximo
 * observado la faceta más votada siempre toca el borde y el gráfico parece
 * idéntico tanto si la media es 4,8 como si es 2,1. El segundo: las etiquetas
 * se anclan según el lado en el que caen, para que las de la izquierda no se
 * metan dentro del polígono.
 *
 * El tercero es lo que hace que esto sobreviva a una pantalla estrecha: las
 * etiquetas son HTML colocado alrededor del SVG, no `<text>` dentro de él. Como
 * `<text>` iba fuera del `viewBox`, no contaba para el tamaño del SVG: al
 * encoger la pantalla el círculo menguaba pero las etiquetas sobresalían
 * siempre lo mismo, y la tarjeta las cortaba —«Enseñanza» se salía del móvil
 * entero—. Meterlas en el `viewBox` las dejaba dentro, sí, pero también las
 * encogía con él: a 375 px la letra quedaba en 8,7 px. En HTML el texto mide
 * 11 px pase lo que pase, la banda que ocupa es una reserva fija en píxeles, y
 * el círculo se queda con todo el ancho que sobre —que en escritorio es casi
 * todo—.
 */
import { scaleLinear, lineRadial, curveLinearClosed } from 'd3';

const RADIUS = 150;
const RINGS = 5;
/** Separación entre el borde del círculo y el arranque de la etiqueta, en
 *  unidades del `viewBox`. */
const LABEL_GAP = 14;

export const RadarChart = ({ data, maxValue = 5, color }) => {
  const angleSlice = (Math.PI * 2) / data.length;
  const rScale = scaleLinear().domain([0, maxValue]).range([0, RADIUS]);

  const radarLine = lineRadial()
    .radius((entry) => rScale(entry.value))
    .angle((_, index) => index * angleSlice)
    .curve(curveLinearClosed);

  return (
    /* El `px` lateral es la banda de las etiquetas: sitio para la más larga a
       11 px —doce caracteres, que es el techo que se fija en `facets.js`—. Va
       en píxeles fijos y no en porcentaje porque el texto tampoco escala. En
       cuanto hay ancho de sobra se ensancha la banda, que es gratis y deja aire
       por si alguna faceta se renombra; en móvil se queda justa, porque ahí
       cada píxel que se lleve la banda se lo quita al círculo. El
       `aspect-square` de dentro es el círculo, y se queda con lo que sobre. */
    <div className="mx-auto w-full max-w-[28rem] px-16 py-5 sm:px-20">
      <div className="relative aspect-square">
        <svg viewBox={`${-RADIUS} ${-RADIUS} ${RADIUS * 2} ${RADIUS * 2}`} className="h-full w-full">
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

          <path
            d={radarLine(data) ?? ''}
            fill={color}
            fillOpacity={0.22}
            stroke={color}
            strokeWidth="2"
          />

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
        </svg>

        {data.map((entry, index) => {
          const angle = angleSlice * index - Math.PI / 2;
          /* En porcentaje del cuadrado, que es lo que hace que la etiqueta siga
             a su eje cuando el círculo cambia de tamaño: el radio del gráfico es
             la mitad del lado, así que un radio equivale a un 50%. */
          const reach = ((RADIUS + LABEL_GAP) / RADIUS) * 50;
          const x = reach * Math.cos(angle);
          const y = reach * Math.sin(angle);
          /* Casi vertical (arriba o abajo) se centra; en los lados se ancla
             hacia fuera para que el texto huya del polígono, no lo invada. */
          const shiftX = Math.abs(x) < 4 ? '-50%' : x > 0 ? '0%' : '-100%';

          return (
            <span
              key={entry.topic}
              className="text-ink-soft absolute text-[11px] leading-none whitespace-nowrap"
              style={{
                left: `${50 + x}%`,
                top: `${50 + y}%`,
                transform: `translate(${shiftX}, -50%)`,
              }}
            >
              {entry.topic}
            </span>
          );
        })}
      </div>
    </div>
  );
};
