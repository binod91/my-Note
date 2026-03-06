import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote, toggleNote }) {
  return (
    <ul>
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          toggleNote={toggleNote}
        />
      ))}
    </ul>
  );
}

export default NoteList;
