import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);

  function addNote(title, text) {
    const newNote = {
      id: Date.now(),
      title,
      text,
      completed: false,
    };

    setNotes((prev) => [...prev, newNote]);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  function toggleNote(id) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, completed: !note.completed } : note,
      ),
    );
  }

  return (
    <div>
      <h1>Notes App</h1>

      <NoteForm addNote={addNote} />

      <NoteList notes={notes} deleteNote={deleteNote} toggleNote={toggleNote} />
    </div>
  );
}

export default App;
