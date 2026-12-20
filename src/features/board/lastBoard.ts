const KEY = 'attract-last-board';

/** Remembers the board opened last, so "where does this go?" lists can put it first. */
export function rememberBoard(boardId: string) {
  try {
    localStorage.setItem(KEY, boardId);
  } catch {
    /* private mode */
  }
}

export function lastBoardId(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
