notes-app is a simple notes app that runs in the browser. This page says what it does, who it is for, and its main parts.

## What it does

- Write a new note.
- Edit a note.
- Delete a note.
- Search your notes.
- Notes are saved in the browser, so they are still there when you come back.

## Who it is for

- Anyone who wants quick personal notes.
- No account or sign-in: each person's notes stay in their own browser.

## Main parts

| Part | What it does |
|---|---|
| Notes list | Shows all your notes. |
| Editor | Where you write and edit a note. |
| Search box | Finds notes that match what you type. |
| Saving | Keeps notes in the browser (localStorage). |

## How it is built

- One web page made with HTML, CSS and JavaScript.
- The code lives in `src/`; the page itself is `src/index.html`.
- There is no server: everything runs in the browser.

## Good to know

- Notes are saved only in the browser where you wrote them. They do not move to another browser or device.
- Clearing the browser's site data deletes the notes.
