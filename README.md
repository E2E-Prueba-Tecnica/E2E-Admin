# AstroBot — Panel de administración

Página de estadísticas del embudo de leads: cuánta gente habló con AstroBot,
cuánta llegó al final y qué dejó por el camino.

## Puesta en marcha

```bash
pnpm install
pnpm run dev
```

Requiere `E2E-Server` levantado y MongoDB en `localhost:27017`. La URL de la API
se configura en `.env`, por ejemplo:

```
VITE_API_URL=http://localhost:3006/api/v1/astrobot
```

### Datos de demostración

Con la base casi vacía el panel no enseña gran cosa. Desde `E2E-Server`:

```bash
pnpm seed:demo
```

Inserta 48 leads inventados con un embudo plausible y fechas repartidas por los
últimos catorce días. Van marcados con `demo: true`, así que se quitan sin tocar
nada real:

```bash
pnpm seed:clean
```

## Cómo está montado

**Las cifras las calcula el servidor, no el panel.** `GET /leads/stats` devuelve
los números ya masticados y `GET /leads/comments?page=&limit=` los comentarios
paginados. El panel no ve nunca la colección de leads: no necesita saber quién
es cada estudiante para dibujar una barra, y así los correos y los comentarios
no aparecen en la pestaña de red del navegador. El cálculo vive en
`E2E-Server/src/leads/lead.stats.js`, en funciones puras que reciben documentos
y devuelven números.

**Las gráficas son de [Rosen Charts](https://rosencharts.com), copiadas y
adaptadas** en `src/shared/charts/` — es una biblioteca de copiar y pegar, no de
npm. Solo añaden `d3`, y solo para las matemáticas: escalas, arcos y curvas. El
dibujo es SVG y `div`s posicionados en porcentajes, sin medir el DOM, así que
salen bien en el primer render y no parpadean al montarse. Los cambios respecto
al original están detallados en `src/shared/charts/ROSEN-CHARTS-LICENSE.md`.

**El embudo se cuenta de dos maneras porque hacen falta las dos.** Acumulado
—cuánta gente alcanzó cada etapa— responde "¿dónde se cae la gente?".
Excluyente —cada estudiante en su etapa más lejana— responde "¿en qué se quedó
cada quien?", y no se puede sacar restando etapas del acumulado: quien contesta
"sí, ya sé qué carrera quiero" se salta el test y aun así puede pedir el pénsum,
así que las etapas no se contienen unas a otras.

**El test se mide contra dos denominadores** por lo mismo: sobre el total de
usuarios mide cuánta gente pasa por él, y sobre los que lo empezaron mide si se
abandona a medias. Con una sola cifra, un embudo sano parecería roto.

**Tres colores de serie, no más.** Los tres pasan las comprobaciones de
daltonismo por pares sobre fondo blanco; a partir del cuarto ya no hay orden que
las siga pasando. Lo que necesita más categorías usa la rampa ordinal de un solo
matiz, que separa por claridad en vez de por tono. Están en
`src/shared/charts/palette.js` — en JavaScript y no en el CSS, porque las
gráficas los reciben por props y Tailwind solo reconoce clases literales.

## Estructura

```
src/
├── app/                          · arranque y rutas
├── features/dashboard/
│   ├── components/               · una sección del panel por archivo
│   ├── data/facets.js            · las 14 facetas del test, en su orden
│   ├── hooks/                    · carga de estadísticas y de comentarios
│   └── pages/DashboardView.jsx   · orden y reparto de datos
├── shared/
│   ├── api/                      · cliente axios y llamadas
│   ├── charts/                   · Rosen Charts adaptadas + paleta
│   └── components/               · marco, tarjeta y estados
└── styles/index.css              · tema claro (tokens de Tailwind v4)
```

## Rutas del servidor que consume

| Método | Ruta | Para qué |
|---|---|---|
| `GET` | `/leads/stats` | Todas las cifras del panel |
| `GET` | `/leads/comments?page=1&limit=5` | Comentarios paginados |

Las dos son nuevas. `GET /leads/metrics`, que devuelve los leads en crudo, sigue
como estaba.
