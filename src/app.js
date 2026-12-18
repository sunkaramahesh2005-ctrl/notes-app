// Connects the notes list and the editor, and saves every change in the browser.
(() => {
  let notes = NotesStorage.load();
  let selectedId = null;

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function selectedNote() {
    return notes.find((note) => note.id === selectedId) || null;
  }

  function persist() {
    const saved = NotesStorage.save(notes);
    Editor.setStatus(saved ? "Saved" : "Not saved: the browser's storage is full or blocked");
  }

  function renderList() {
    NotesList.render(notes, selectedId, select);
  }

  function select(id) {
    selectedId = id;
    renderList();
    Editor.show(selectedNote());
    Editor.setStatus("");
  }

  function selectNewest() {
    const newest = NotesList.newestFirst(notes)[0];
    select(newest ? newest.id : null);
  }

  document.getElementById("new-note").addEventListener("click", () => {
    const note = { id: newId(), title: "", body: "", updatedAt: Date.now() };
    notes.push(note);
    select(note.id);
    persist();
    Editor.focusTitle();
  });

  Editor.init({
    onChange(changes) {
      const note = selectedNote();
      if (!note) return;
      Object.assign(note, changes, { updatedAt: Date.now() });
      persist();
      renderList();
    },
    onDelete() {
      const note = selectedNote();
      if (!note) return;
      if (!confirm(`Delete "${NotesList.displayTitle(note)}"? This cannot be undone.`)) return;
      notes = notes.filter((n) => n.id !== note.id);
      persist();
      selectNewest();
    },
  });

  selectNewest();
})();
