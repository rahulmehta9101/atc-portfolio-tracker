/* React side of the router: the current address and what it means, re-rendering when it changes. */
import { useSyncExternalStore } from 'react';
import { getRoute, subscribe } from './router.js';

export const useRoute = () => useSyncExternalStore(subscribe, getRoute);
