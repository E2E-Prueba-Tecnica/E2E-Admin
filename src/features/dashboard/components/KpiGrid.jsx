import { KpiCard } from './KpiCard.jsx';
import { SERIES } from '../../../shared/charts/palette.js';

/**
 * Las ocho cifras de cabecera, en el orden del recorrido del estudiante.
 *
 * El orden no es decorativo: se lee de izquierda a derecha como el embudo, de
 * "entró" a "se despidió". Ordenadas por importancia o por tamaño habría que
 * reconstruir mentalmente el recorrido cada vez.
 */
export const KpiGrid = ({ totals, rates, satisfaction }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <KpiCard
      label="Usuarios"
      value={totals.leads}
      hint={`${totals.leads} escribieron un nombre propio`}
    />

    <KpiCard
      label="Completaron el test"
      value={totals.completedTest}
      /* Las dos cifras, y no una: quien contesta "sí, ya sé qué carrera quiero"
         nunca ve el test, así que sobre el total esto mide cuánta gente pasa
         por él, y sobre los que empezaron mide si se abandona a medias. */
      hint={`${rates.completedOfAll}% del total · ${rates.completedOfReached}% de los que lo empezaron`}
      share={rates.completedOfAll}
      accent={SERIES.test}
    />

    <KpiCard
      label="Interesados en una carrera"
      value={totals.interested}
      hint={`${rates.interested}% del total · ${rates.careersPerInterested} carreras por persona`}
      share={rates.interested}
    />

    <KpiCard
      label="Descargaron un pénsum"
      value={totals.pensums}
      hint={`${rates.pensum}% del total`}
      share={rates.pensum}
    />

    <KpiCard
      label="Índice de satisfacción"
      value={`${satisfaction.index}%`}
      hint={`Media de ${satisfaction.average} sobre 5, en ${satisfaction.count} calificaciones`}
      share={satisfaction.index}
      accent={SERIES.bot}
    />

    <KpiCard
      label="Correos captados"
      value={totals.uniqueEmails}
      hint="Direcciones distintas que pidieron un pénsum"
    />

    <KpiCard
      label="Carreras marcadas"
      value={totals.interestPicks}
      hint="Suma de todos los intereses confirmados"
    />

    <KpiCard
      label="Comentarios"
      value={totals.commented}
      hint={`${totals.rated} calificaron el servicio al despedirse`}
    />
  </div>
);
