/** Route for a screen id (the design's artboard name, e.g. `HomeMain`). */
export function screenPath(id: string): string {
  return `/design/s/${id}`;
}
