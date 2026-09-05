import { createBrowserRouter } from 'react-router-dom';
import { SiteLayout } from '../components/layout/SiteLayout';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { RouteError, RouteLoading } from '../pages/RouteStates';

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    HydrateFallback: RouteLoading,
    ErrorBoundary: RouteError,
    children: [
      { path: '/', element: <HomePage /> },
      {
        path: '/packages',
        lazy: async () => ({
          Component: (await import('../pages/PackagesPage')).PackagesPage,
        }),
      },
      {
        path: '/about-contact',
        lazy: async () => ({
          Component: (await import('../pages/AboutContactPage'))
            .AboutContactPage,
        }),
      },
      {
        path: '/events',
        lazy: async () => ({
          Component: (await import('../pages/EventsPage')).EventsPage,
        }),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
