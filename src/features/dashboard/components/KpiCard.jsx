/**
 * Cifra suelta con su contexto.
 *
 * Una barra de una sola categoría no dice nada que el número no diga mejor, así
 * que estas seis métricas no son gráficas: son la cifra en grande y, debajo, lo
 * que hace falta para entenderla. "412 usuarios" sin nada al lado no se puede
 * juzgar; "412 · 68% de los que empezaron" sí.
 *
 * La barra de progreso solo aparece cuando el valor *es* una parte de un todo.
 * Un porcentaje sobre el total tiene barra; el número de correos captados no,
 * porque no hay techo contra el que compararlo.
 */
export const KpiCard = ({ label, value, hint, share, accent = '#2A78D6' }) => (
  <div className="rounded-xl border border-line bg-surface p-4 shadow-sm shadow-slate-900/[0.03]">
    <p className="text-xs font-medium tracking-wide text-muted uppercase">{label}</p>
    <p className="tabular mt-1.5 text-3xl leading-none font-semibold text-ink">{value}</p>
    {hint && <p className="mt-2 text-xs leading-snug text-ink-soft">{hint}</p>}

    {typeof share === 'number' && (
      <div
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line-soft"
        role="img"
        aria-label={`${share}% del total`}
      >
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.min(100, share)}%`, backgroundColor: accent }}
        />
      </div>
    )}
  </div>
);
