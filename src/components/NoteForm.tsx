export default function NoteForm() {
  return (
    <form onSubmit={handleSubmitNote} action="#">
      <div>
        <label htmlFor="noteTitleInput">Note Title</label>
        <input
          id="noteTitleInput"
          type="text"
          onChange={(e) => setNoteTitle(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="noteContentInput">Note Title</label>
        <textarea
          id="noteContentInput"
          onChange={(e) => setNoteContent(e.target.value)}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
