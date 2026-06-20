import { useState } from "react";
import type { Note } from "./types/Note";
import NoteList from "./components/NoteList";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [noteTitle, setNoteTitle] = useState<string>("");
  const [noteContent, setNoteContent] = useState<string>("");

  const handleSubmitNote = () => {
    const randString = Math.random().toString(36).substring(2);
    const newNotes = [
      ...notes,
      {
        id: randString,
        title: noteTitle,
        content: noteContent,
      },
    ];
    setNotes(newNotes);
  };

  return (
    <>
      <h1>Simple Notes App</h1>
      <p>This is a very very simple notes app built with react</p>

      <NoteList notes={notes} />
    </>
  );
}
