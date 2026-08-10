/**
 * Marcas de eje para magnitudes que se cuentan, no se miden.
 *
 * `scale.ticks(n)` de d3 asume valores continuos: sobre un dominio de 0 a 3
 * propone 0, 0.5, 1, 1.5… y formatearlas como enteros deja el eje repitiendo
 * "0 0 1 1 2 2 3". Aquí todo lo que se grafica son personas —no hay medio
 * estudiante—, así que se redondea y se quitan los duplicados.
 *
 * `Set` conserva el orden de inserción, y las marcas de d3 vienen ordenadas,
 * así que el resultado sigue siendo monótono sin necesidad de ordenarlo.
 */
export const integerTicks = (scale, count = 5) => [
  ...new Set(scale.ticks(count).map((value) => Math.round(value))),
];
