// Notes list: shows every note, most recently edited first, and reports which one is clicked.
const NotesList = (() => {
  const list = document.getElementById("notes-list");
  const empty = document.getElementById("notes-empty");

  function displayTitle(note) {
    return note.title.trim() || "Untitled";
  }

  function preview(note) {
    const firstLine = note.body.trim().split("\n")[0];
    return firstLine.length > 80 ? firstLine.slice(0, 80) + "…" : firstLine;
  }

  function formatDate(timestamp) {
    return new Date(timestamp).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  }

  // Most recently edited first; on a tie, the note added later comes first.
  function newestFirst(notes) {
    return notes
      .map((note, index) => ({ note, index }))
      .sort((a, b) => b.note.updatedAt - a.note.updatedAt || b.index - a.index)
      .map(({ note }) => note);
  }

  function render(notes, selectedId, onSelect) {
    list.replaceChildren();
    empty.hidden = notes.length > 0;

    for (const note of newestFirst(notes)) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "note-item";
      if (note.id === selectedId) button.setAttribute("aria-current", "true");
      button.addEventListener("click", () => onSelect(note.id));

      const title = document.createElement("span");
      title.className = "note-item-title";
      title.textContent = displayTitle(note);

      const date = document.createElement("span");
      date.className = "note-item-date";
      date.textContent = formatDate(note.updatedAt);

      const text = document.createElement("span");
      text.className = "note-item-preview";
      text.textContent = preview(note);

      button.append(title, date, text);
      const item = document.createElement("li");
      item.append(button);
      list.append(item);
    }
  }

  return { render, displayTitle, newestFirst };
})();
