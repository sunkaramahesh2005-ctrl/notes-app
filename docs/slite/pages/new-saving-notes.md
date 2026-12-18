Notes are saved in the browser using localStorage. The code is in `src/storage.js`.

## How saving works

- Every change is saved straight away, as you type. There is no Save button.
- All notes are kept together under one localStorage key: `notes-app.notes`.
- Each note has an ID, a title, its text, and when it was last edited.

## When something goes wrong

| Problem | What happens |
|---|---|
| The browser will not save (storage full or blocked) | The editor shows "Not saved: the browser's storage is full or blocked". |
| Saved notes cannot be read | The app starts with no notes instead of breaking. Saving a new note then replaces the unreadable data. |

## Good to know

- Notes stay only in the browser where they were written. They do not move to another browser or device.
- Clearing the browser's site data deletes the notes.
