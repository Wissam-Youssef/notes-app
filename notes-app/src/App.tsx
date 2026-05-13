import './App.css';
import { useState } from "react";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";

export type Note = {
  id: number;
  content: string;
  priority: string;
  category: string;
  color: string;
};

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const addNote = (note: Omit<Note, "id">) => {
    setNotes((prevNotes) => [...prevNotes, { ...note, id: Date.now() }]);
  };

  const updateNote = (updatedNote: Note) => {
    setNotes((prevNotes) => prevNotes.map((note) => (note.id === updatedNote.id ? updatedNote : note)));
    setEditingNote(null);
  };

  const deleteNote = (id: number) => {
    setNotes((prevNotes) => prevNotes.filter((n) => n.id !== id));
    if (editingNote?.id === id) {
      setEditingNote(null);
    }
  };

  const editNote = (note: Note) => {
    setEditingNote(note);
  };

  const cancelEdit = () => {
    setEditingNote(null);
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-lg w-[800px] flex">
        <NoteList notes={notes} onDelete={deleteNote} onEdit={editNote} />
        <NoteForm
          onAdd={addNote}
          onUpdate={updateNote}
          onCancel={cancelEdit}
          editingNote={editingNote}
        />
      </div>
    </div>
  );
}