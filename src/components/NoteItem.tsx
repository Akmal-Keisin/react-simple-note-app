import type { Note } from "../types/Note";

export default function NoteItem({ note }: { note: Note }) {
  return <>{note.title}</>;
}
