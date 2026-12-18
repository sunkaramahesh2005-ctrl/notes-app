notes-app is a simple notes app that runs in the browser. This page says what it does, who it is for, and its main parts.

## What it does

- Write a new note.
- Edit a note.
- Delete a note.
- Search your notes (not built yet).
- Notes are saved in the browser, so they are still there when you come back.

## Who it is for

- Anyone who wants quick personal notes.
- No account or sign-in: each person's notes stay in their own browser.

## Main parts

| Part | What it does |
|---|---|
| Notes list | Shows all your notes. |
| Editor | Where you write and edit a note. |
| Search box | Finds notes that match what you type (not built yet). |
| Saving | Keeps notes in the browser (localStorage). |

## How it is built

- One web page made with HTML, CSS and JavaScript.
- The code lives in `src/`; the page itself is `src/index.html`.
- There is no server: everything runs in the browser.

| File | What it does |
|---|---|
| `src/index.html` | The page: notes list on the left, editor on the right. |
| `src/app.js` | Connects the notes list, the editor and saving. Every change is saved as you type. |
| `src/style.css` | The look. On narrow screens the list sits above the editor. |
| `src/notes-list.js` | The notes list (see the Notes list page). |
| `src/editor.js` | The editor (see the Note editor page). |
| `src/storage.js` | Saving in the browser (see the Saving notes page). |

## How to run it

- Open `src/index.html` in a browser.
- Nothing to install, and no server to start.

## Good to know

- Notes are saved only in the browser where you wrote them. They do not move to another browser or device.
- Clearing the browser's site data deletes the notes.
