import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from '../../shared/components/AdminLayout.jsx';
import { DashboardView } from '../../features/dashboard/pages/DashboardView.jsx';

/**
 * Hoy el panel tiene una sola página, pero el enrutador ya está montado: la
 * siguiente vista —el listado de leads uno a uno, por ejemplo— entra aquí sin
 * tener que reorganizar el arranque de la aplicación.
 */
export const AppRoutes = () => (
  <Routes>
    <Route element={<AdminLayout />}>
      <Route path="/" element={<DashboardView />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);
