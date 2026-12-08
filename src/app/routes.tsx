import type { RouteObject } from "react-router-dom";
import { SERVICE_PAGES, servicePath } from "../data/servicePages";
import { SiteLayout } from "../components/layout/SiteLayout";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { RouteError, RouteLoading } from "../pages/RouteStates";

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    HydrateFallback: RouteLoading,
    ErrorBoundary: RouteError,
    children: [
      { path: "/", element: <HomePage /> },
      {
        path: "/packages",
        lazy: async () => ({
          Component: (await import("../pages/PackagesPage")).PackagesPage,
        }),
      },
      {
        path: "/about-contact",
        lazy: async () => ({
          Component: (await import("../pages/AboutContactPage"))
            .AboutContactPage,
        }),
      },
      {
        path: "/events",
        lazy: async () => ({
          Component: (await import("../pages/EventsPage")).EventsPage,
        }),
      },
      ...SERVICE_PAGES.map(({ slug }) => ({
        path: servicePath(slug),
        lazy: async () => ({ Component: (await import("../pages/ServicePage")).ServicePage }),
      })),
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
