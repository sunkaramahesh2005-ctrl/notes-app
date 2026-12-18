// Note editor: edit the selected note's title and text, or delete it.
const Editor = (() => {
  const form = document.getElementById("editor-form");
  const emptyMessage = document.getElementById("editor-empty");
  const title = document.getElementById("note-title");
  const body = document.getElementById("note-body");
  const deleteButton = document.getElementById("delete-note");
  const status = document.getElementById("save-status");

  function init({ onChange, onDelete }) {
    title.addEventListener("input", () => onChange({ title: title.value }));
    body.addEventListener("input", () => onChange({ body: body.value }));
    deleteButton.addEventListener("click", onDelete);
    form.addEventListener("submit", (event) => event.preventDefault());
    // Enter in the title moves on to the note text.
    title.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        body.focus();
      }
    });
  }

  // Show a note in the editor, or the empty message when there is none.
  function show(note) {
    form.hidden = !note;
    emptyMessage.hidden = Boolean(note);
    title.value = note ? note.title : "";
    body.value = note ? note.body : "";
  }

  function focusTitle() {
    title.focus();
  }

  function setStatus(text) {
    status.textContent = text;
  }

  return { init, show, focusTitle, setStatus };
})();
