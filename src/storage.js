// Saves notes in the browser (localStorage).
// A note is { id, title, body, updatedAt }, where updatedAt is a timestamp in milliseconds.
const NotesStorage = (() => {
  const KEY = "notes-app.notes";

  function isNote(value) {
    return value && typeof value.id === "string";
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter(isNote).map((note) => ({
        id: note.id,
        title: typeof note.title === "string" ? note.title : "",
        body: typeof note.body === "string" ? note.body : "",
        updatedAt: Number(note.updatedAt) || 0,
      }));
    } catch {
      return []; // unreadable data or storage blocked: start with no notes
    }
  }

  // Returns false if the browser would not save (storage full or blocked).
  function save(notes) {
    try {
      localStorage.setItem(KEY, JSON.stringify(notes));
      return true;
    } catch {
      return false;
    }
  }

  return { load, save };
})();
