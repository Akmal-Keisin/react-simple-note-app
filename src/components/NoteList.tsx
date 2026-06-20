import type { Note } from "../types/Note";

export default function NoteList({ notes }: { notes: Note[] }) {
  if (notes.length > 0) {
    return (
      <ul>
        {notes.map((note: Note) => (
          <li key={note.id}>{note.title}</li>
        ))}
      </ul>
    );
  } else {
    return <p>Empty Notes</p>;
  }
}
