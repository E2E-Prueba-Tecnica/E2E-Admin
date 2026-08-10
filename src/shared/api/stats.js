import { apiClient } from './client.js';

/**
 * Cifras agregadas del embudo.
 *
 * El servidor manda los números ya calculados, no los leads: el panel no
 * necesita saber quién es cada estudiante para dibujar una barra, y así los
 * correos y los comentarios no viajan hasta la pestaña de red del navegador.
 */
export const fetchStats = async () => {
  const { data } = await apiClient.get('/leads/stats');
  return data?.data ?? null;
};

/**
 * Comentarios finales, una página cada vez.
 *
 * La paginación es del servidor y no de un `slice` en memoria porque el número
 * de comentarios crece con el uso y no tiene techo; traerlos todos para enseñar
 * cinco sería descargar la lista entera en cada visita.
 */
export const fetchComments = async ({ page = 1, limit = 5 } = {}) => {
  const { data } = await apiClient.get('/leads/comments', { params: { page, limit } });
  return data?.data ?? null;
};
