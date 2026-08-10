/**
 * Las catorce facetas del test, en el orden en que se preguntan.
 *
 * El servidor devuelve las medias por índice y no por nombre: la redacción de
 * las preguntas vive en `dialogues.json` del cliente, y duplicarla en el
 * servidor obligaría a desplegar el backend cada vez que alguien reescriba una
 * frase. El índice es el contrato; este archivo es la traducción.
 *
 * **El orden importa y tiene que coincidir con `nodes.test.questions` de
 * `dialogues.json`.** Si allí se añade o se reordena una pregunta, aquí también.
 *
 * Cada faceta lleva dos textos porque tienen dos trabajos distintos: `short` es
 * la etiqueta del radar, donde catorce nombres compiten por el borde de un
 * círculo y no caben más de doce caracteres; `label` es el nombre completo, que
 * es el que se puede leer con calma en la lista de al lado.
 */
export const FACETS = [
  { short: 'Software', label: 'Programación y sistemas digitales' },
  { short: 'Electrónica', label: 'Electrónica, máquinas y robótica' },
  { short: 'Matemática', label: 'Matemática, física y modelos abstractos' },
  { short: 'Obras', label: 'Obras, estructuras e instalaciones' },
  { short: 'Procesos', label: 'Optimización de procesos y operaciones' },
  { short: 'Liderazgo', label: 'Dirección de equipos y emprendimiento' },
  { short: 'Finanzas', label: 'Dinero, cuentas y decisiones de inversión' },
  { short: 'Mercadeo', label: 'Clientes, ventas y mercadeo' },
  { short: 'Personas', label: 'Trato directo: escuchar, atender y acompañar' },
  { short: 'Laboratorio', label: 'Química, biología y experimentación' },
  { short: 'Salud', label: 'Salud, nutrición y bienestar físico' },
  { short: 'Enseñanza', label: 'Enseñanza y acompañamiento del aprendizaje' },
  { short: 'Creatividad', label: 'Diseño, comunicación y expresión' },
  { short: 'Ambiente', label: 'Energía, ambiente y recursos naturales' },
];

/** Nota máxima del test: el deslizador del cliente va de 1 a 5. */
export const MAX_SCORE = 5;
