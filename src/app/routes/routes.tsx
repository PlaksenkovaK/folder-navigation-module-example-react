import { createBrowserRouter, Navigate, type RouteObject } from 'react-router';
import CompanyNavigationDemoPage from '@/pages/CompanyNavigationDemoPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <CompanyNavigationDemoPage />,
  } as RouteObject,
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default router;
