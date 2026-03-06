function NoteItem({ note, deleteNote, toggleNote }) {
  return (
    <li>
      <h3
        onClick={() => toggleNote(note.id)}
        style={{
          textDecoration: note.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {note.title}
      </h3>

      <p>{note.text}</p>

      <button onClick={() => deleteNote(note.id)}>Delete</button>
    </li>
  );
}

export default NoteItem;
