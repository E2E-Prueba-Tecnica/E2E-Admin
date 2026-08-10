/**
 * Leyenda de una gráfica.
 *
 * Existe siempre que haya dos o más series, y no es opcional: si la única forma
 * de saber qué es la línea naranja es el color, quien no distinga naranja de
 * azul —que es alrededor de una de cada doce personas— no puede leer la
 * gráfica. Con la leyenda, el nombre está escrito.
 *
 * Con `values` la leyenda hace doble trabajo y también es la tabla de cifras,
 * que es lo que exige la regla de contraste para los tonos claros: el número
 * está en texto, no solo en el tamaño de un sector.
 */
export const Legend = ({ items, className = '' }) => (
  <ul className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
    {items.map((item) => (
      <li key={item.label} className="flex items-center gap-2 text-xs text-ink-soft">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
          style={{ backgroundColor: item.color }}
        />
        <span>{item.label}</span>
        {item.value !== undefined && (
          <span className="tabular font-semibold text-ink">{item.value}</span>
        )}
      </li>
    ))}
  </ul>
);
