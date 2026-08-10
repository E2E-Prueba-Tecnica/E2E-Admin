/**
 * Colores de las gráficas.
 *
 * Están en JavaScript y no en el CSS porque las gráficas los reciben por props:
 * Tailwind solo reconoce nombres de clase literales, así que un color elegido en
 * tiempo de ejecución tiene que llegar como valor, no como clase.
 *
 * ## Por qué solo tres tonos
 *
 * Los tres pasan las comprobaciones de daltonismo por pares sobre fondo blanco
 * —peor par ΔE 9,2 en deuteranopía y 24,0 en visión normal— y a partir del
 * cuarto ya no hay ningún orden de tonos que las siga pasando. Cuando una
 * gráfica necesita más de tres categorías no se inventa un cuarto tono: se usa
 * `ORDINAL_RAMP`, que separa por claridad en vez de por matiz y aguanta seis
 * pasos sin ambigüedad.
 *
 * Cada tono significa lo mismo en todo el panel, para que el color se pueda
 * leer sin volver a la leyenda:
 */
export const SERIES = {
  /** Lo que hace el estudiante: visitas, interés, descargas. */
  user: '#2A78D6',
  /** Lo que propone AstroBot: carreras recomendadas por el algoritmo. */
  bot: '#EB6834',
  /** Avance dentro del test. */
  test: '#1BAF7A',
};

/**
 * Rampa de un solo matiz para lo que tiene orden natural: etapas del embudo,
 * notas de 1 a 5. Va de claro a oscuro, y el paso más claro se queda en 2,1:1
 * contra el blanco —por debajo de eso la primera barra se confundiría con la
 * tarjeta—.
 */
export const ORDINAL_RAMP = ['#86B6EF', '#5598E7', '#2A78D6', '#1C5CAB', '#104281', '#0D366B'];

/**
 * Devuelve `count` pasos repartidos por toda la rampa.
 *
 * Coger siempre los primeros dejaría las series cortas en un abanico de azules
 * casi iguales; repartiendo, dos categorías salen en los extremos y se
 * distinguen sin esfuerzo.
 */
export const rampOf = (count) => {
  if (count <= 1) return [ORDINAL_RAMP[2]];
  if (count >= ORDINAL_RAMP.length) return ORDINAL_RAMP.slice(0, count);

  const step = (ORDINAL_RAMP.length - 1) / (count - 1);
  return Array.from({ length: count }, (_, index) => ORDINAL_RAMP[Math.round(index * step)]);
};
