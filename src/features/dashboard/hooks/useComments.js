import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchComments } from '../../../shared/api/stats.js';

/** Comentarios por página. El enunciado del panel pide cinco. */
export const PAGE_SIZE = 5;

/**
 * Comentarios paginados, una página cada vez.
 *
 * La página vive aquí y no en el componente porque cambiarla *es* una petición:
 * separar "qué página quiero" de "qué página tengo" dejaría al paginador
 * marcando la 3 mientras en pantalla siguen los comentarios de la 2.
 *
 * Cuando se pasa de página se mantienen visibles los comentarios anteriores y
 * solo se atenúan. Vaciarlos encoge la tarjeta durante la espera, la página da
 * un salto y los botones de paginación se van de debajo del cursor justo
 * cuando alguien iba a pulsar el siguiente.
 */
export const useComments = () => {
  const [page, setPage] = useState(1);
  const [state, setState] = useState({
    status: 'loading',
    items: [],
    total: 0,
    totalPages: 1,
    error: null,
  });
  const latestRequest = useRef(0);
  /* Espejo de `totalPages` para poder acotar la página sin que `goTo` dependa
     del estado: si dependiera, cambiaría en cada carga y con él todos los
     botones del paginador. */
  const totalPagesRef = useRef(1);
  /* Distingue el montaje del cambio de página: son la misma llamada pero no
     merecen el mismo aviso en pantalla. */
  const mounted = useRef(false);

  /**
   * `announce` separa la primera carga del cambio de página. Al montar, el
   * estado ya nace en `loading` y volver a marcarlo sería un render de más;
   * al cambiar de página sí hay que atenuar la lista que ya está en pantalla.
   */
  const load = useCallback(async (target, announce = true) => {
    const request = ++latestRequest.current;
    if (announce) setState((current) => ({ ...current, status: 'loading', error: null }));

    try {
      const data = await fetchComments({ page: target, limit: PAGE_SIZE });
      if (request !== latestRequest.current) return;
      totalPagesRef.current = data?.totalPages ?? 1;
      setState({
        status: 'ready',
        items: data?.items ?? [],
        total: data?.total ?? 0,
        totalPages: data?.totalPages ?? 1,
        error: null,
      });
    } catch (error) {
      if (request !== latestRequest.current) return;
      setState((current) => ({
        ...current,
        status: 'error',
        error: error?.response?.data?.message ?? 'No se pudieron cargar los comentarios.',
      }));
    }
  }, []);

  useEffect(() => {
    /* En la primera carga `announce` va en `false`: el estado ya nace en
       `loading` y no hace falta tocarlo hasta que llegue la respuesta. */
    load(page, mounted.current);
    mounted.current = true;
  }, [load, page]);

  /**
   * El número de páginas puede encogerse entre dos cargas y dejar la actual
   * fuera de rango. Se acota aquí en vez de confiar en que los botones nunca
   * ofrezcan un número imposible.
   */
  const goTo = useCallback((target) => {
    setPage(Math.min(Math.max(1, target), totalPagesRef.current));
  }, []);

  const reload = useCallback(() => load(page), [load, page]);

  return { ...state, page, goTo, reload };
};
