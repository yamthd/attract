import { createContext } from 'react';

/** Cards just added to the board this visit: they wear a "ใหม่" tag until the board is left. */
export const FreshContext = createContext<ReadonlySet<string>>(new Set());
