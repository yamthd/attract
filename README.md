# Attract

Habit tracker for content creators, built from the "Attract – Habit Tracker Wireframes" design.
Everything is saved in this browser (IndexedDB); nothing is pre-filled.

```bash
npm install
npm run dev
```

## What works

- **Studio:** projects (each with EP boards, plus a pile for ideas not on a board yet), ideas from a link, pictures, a
  note or a video from the device, and an "unsorted" pile.
- **Video from the device (V1):** cut ranges, take frames, put stickers or a note on a moment; each
  range or frame becomes a card (nothing marked = the whole clip; over 10 minutes must be cut first).
  The video file is kept only in this browser, apart from the app data, so it is not in backups.
- **Paste bar:** on boards, and at the top of the other pages, where it asks for the project and
  board. New cards get a "ใหม่" tag and an undo; a link already on the board is pointed out.
- **Board (H1):** a free canvas. Drag cards anywhere (arrow keys also move a focused card); the
  position is saved. Sticker drawer: drag HOOK / MUST / HIGHLIGHT onto a card, or tap a sticker and
  then tap cards. Paste bar for a copied link, board switcher, and add-idea button.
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
