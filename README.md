# Attract

Habit tracker for content creators, built from the "Attract – Habit Tracker Wireframes" design.
Everything is saved in this browser (IndexedDB); nothing is pre-filled.

```bash
npm install
npm run dev
```

## What works

- **Studio:** projects (series with EP boards, or a single clip), ideas from a link, pictures or a
  note, and an "unsorted" pile.
- **Board (H1):** a free canvas. Drag cards anywhere (arrow keys also move a focused card); the
  position is saved. Sticker drawer: drag HOOK / MUST / HIGHLIGHT onto a card, or tap a sticker and
  then tap cards. Paste bar for a copied link, board switcher, and add-idea button.
- **Groups (H6):** drag a card onto another (or into a group's frame) to group them; เลิกทำ undoes it.
  A group's stickers are every member's plus any stuck on its frame, and count for every card in it
  (sticker counts, R1, the brief). Drag a card out and its own sticker leaves with it. Fold a group into
  a stack, drag the frame to move the whole group, or ungroup from its ⋯ menu.
- **Brief:** R1 setup (sticker groups + preset), R2 editor (hook, storyboard, must-have checklist,
  mood, music, caption), R3 summary (copy, share, print to PDF).
- **Profile:** name, Brand Kit presets, backup to and restore from a file.
- Insight shows "coming soon" (needs the IG / TikTok APIs).

## Code

- `src/store/`: data types, the persisted store (zustand + idb-keyval), brief builder.
- `src/features/<area>/`: screens and their CSS (`board`, `studio`, `brief`, `home`, `profile`).
- `src/ui/`: shared UI kit (Button, Sheet, TopBar, Field, Sticker, Icon…), styles in `ui/ui.css`.
- `src/styles/tokens.css`: palette, type and shadows from the design.
- `src/prototype/`: the static design screens, viewable at `/#/design` for reference.
