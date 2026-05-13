import type { Note } from "../App";

type Props = {
  notes: Note[];
  onDelete: (id: number) => void;
  onEdit: (note: Note) => void;
};

export default function NoteList({ notes, onDelete, onEdit }: Props) {
  return (
    <div className="w-1/2 p-4 border-r space-y-3">
      {notes.length === 0 && <p className="text-gray-400">No notes yet</p>}

      {notes.map((note) => (
        <div
          key={note.id}
          className="p-3 rounded flex flex-col gap-3"
          style={{ backgroundColor: note.color }}
        >
          <div className="flex justify-between items-start gap-4">
            <div>
              <p className="font-semibold">{note.content}</p>
              <p className="text-sm text-gray-700">Category: {note.category}</p>
              <p className="text-sm text-gray-700">Priority: {note.priority}</p>
            </div>

            <div className="space-x-2 self-start">
              <button
                type="button"
                onClick={() => onEdit(note)}
                className="text-blue-500"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(note.id)}
                className="text-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}