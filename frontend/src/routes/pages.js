/* The React pages of the shell, each loaded only when it is first needed (its own file in the build).
   routeTable.js names them by key (route.page). */
import { lazy } from 'react';

export const PAGES = {
  auth: lazy(() => import('../components/AuthScreen.jsx')),
  admin: lazy(() => import('../components/AdminPage.jsx')),
};
/* not reached through a route of their own */
export const TrackerPage = lazy(() => import('../legacy/LegacyApp.jsx'));
export const VerifyPage = lazy(() => import('../components/VerifyScreen.jsx'));
export const NotFoundPage = lazy(() => import('../components/NotFoundPage.jsx'));
