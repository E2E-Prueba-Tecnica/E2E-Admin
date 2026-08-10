import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchStats } from '../../../shared/api/stats.js';

/**
 * Carga las cifras del embudo, con recarga manual.
 *
 * Un solo estado con tres campos en lugar de tres `useState` sueltos: así no
 * existe el instante en que `loading` ya es `false` pero `data` todavía es
 * `null`, que es justo el que hace que la vista intente pintar una gráfica sin
 * datos.
 *
 * El contador de peticiones resuelve la carrera entre dos cargas. Al pulsar
 * "Actualizar" dos veces seguidas, la primera respuesta puede llegar después de
 * la segunda; sin descartarla, el panel acabaría mostrando las cifras más
 * viejas de las dos. Solo escribe en el estado la petición que sigue siendo la
 * última.
 */
export const useDashboardStats = () => {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const latestRequest = useRef(0);

  /**
   * `announce` distingue la carga inicial de una recarga a mano.
   *
   * En la primera no hay nada que anunciar —el estado ya nace en `loading`— y
   * marcarlo otra vez sería un render de más nada más montar el componente. En
   * la recarga sí: hay que pasar a `refreshing` para que el botón se
   * deshabilite y se vea que la petición salió.
   */
  const load = useCallback(async (announce = true) => {
    const request = ++latestRequest.current;

    /* Al recargar se conservan las cifras anteriores en pantalla: vaciarlas
       haría saltar la página al alto del esqueleto y volver, y ese salto se lee
       como un error aunque la recarga vaya bien. */
    if (announce) {
      setState((current) => ({ ...current, status: current.data ? 'refreshing' : 'loading' }));
    }

    try {
      const data = await fetchStats();
      if (request !== latestRequest.current) return;
      setState({ status: 'ready', data, error: null });
    } catch (error) {
      if (request !== latestRequest.current) return;
      setState({
        status: 'error',
        data: null,
        error:
          error?.response?.data?.message ??
          'No hay respuesta del servidor. Comprueba que E2E-Server esté levantado en el puerto 3006.',
      });
    }
  }, []);

  useEffect(() => {
    /* La regla marca cualquier función que *pueda* llegar a `setState` desde un
       efecto, sin mirar la condición que lo impide. Con `announce` en `false`
       este camino no toca el estado hasta que la respuesta vuelve, que es
       exactamente lo que la regla pide. */
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(false);
  }, [load]);

  const reload = useCallback(() => load(true), [load]);

  return { ...state, reload };
};
