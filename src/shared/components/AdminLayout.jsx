import { Outlet } from 'react-router-dom';

/**
 * Marco del panel: cabecera fija y una columna centrada con ancho máximo.
 *
 * El ancho se limita a propósito. En un monitor ancho, una rejilla que se
 * estira sin tope deja tarjetas de dos metros con una cifra dentro y obliga a
 * barrer la pantalla con la vista para comparar dos números que deberían caber
 * en un golpe de mirada.
 */
export const AdminLayout = () => (
  <div className="min-h-screen bg-canvas">
    <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-6 py-3.5">
        <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" />
        <div>
          <p className="text-sm leading-tight font-semibold text-ink">AstroBot · Panel</p>
          <p className="text-xs leading-tight text-muted">Estadísticas del embudo de leads</p>
        </div>
      </div>
    </header>

    <main className="mx-auto max-w-[1280px] px-6 py-8">
      <Outlet />
    </main>
  </div>
);
