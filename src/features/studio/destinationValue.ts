/** Where an idea is kept: '' = ideas not filed yet, `p:<id>` = project, `b:<id>` = EP board. */
export type DestinationValue = string;

export function toDestination(projectId: string | null, boardId: string | null): DestinationValue {
  if (boardId) return `b:${boardId}`;
  if (projectId) return `p:${projectId}`;
  return '';
}

export function fromDestination(
  value: DestinationValue,
  boards: { id: string; projectId: string }[],
): { projectId: string | null; boardId: string | null } {
  if (value.startsWith('b:')) {
    const board = boards.find((b) => b.id === value.slice(2));
    if (board) return { projectId: board.projectId, boardId: board.id };
  }
  if (value.startsWith('p:')) return { projectId: value.slice(2), boardId: null };
  return { projectId: null, boardId: null };
}
