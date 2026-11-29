import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

const modules = import.meta.glob<{ default: ComponentType }>('./[A-Z]*.tsx');

/** Lazily loaded screen components, keyed by screen id. */
export const screenComponents: Record<
  string,
  LazyExoticComponent<ComponentType>
> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [
    path.slice(2, -4), // "./HomeMain.tsx" -> "HomeMain"
    lazy(load),
  ]),
);
