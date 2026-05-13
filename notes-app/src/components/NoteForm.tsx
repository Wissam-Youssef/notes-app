import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import type { Note } from "../App";

type Props = {
  onAdd: (note: Omit<Note, "id">) => void;
  onUpdate: (note: Note) => void;
  onCancel: () => void;
  editingNote: Note | null;
};

const categoryColors: Record<string, string> = {
  Work: "#bfdbfe",
  Personal: "#bbf7d0",
  Study: "#fde68a",
};

export default function NoteForm({ onAdd, onUpdate, onCancel, editingNote }: Props) {
  const [content, setContent] = useState<string>("");
  const [priority, setPriority] = useState<string>("1");
  const [category, setCategory] = useState<string>("");

  useEffect(() => {
    if (editingNote) {
      setContent(editingNote.content);
      setPriority(editingNote.priority);
      setCategory(editingNote.category);
    } else {
      setContent("");
      setPriority("1");
      setCategory("");
    }
  }, [editingNote]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!content.trim() || !category) return;

    const notePayload = {
      content: content.trim(),
      priority,
      category,
      color: categoryColors[category] ?? "#ffffff",
    };

    if (editingNote) {
      onUpdate({ ...editingNote, ...notePayload });
    } else {
      onAdd(notePayload);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-1/2 p-4">
      <label className="block mb-2">Content:</label>
      <textarea
        className="w-full border p-2 mb-3"
        value={content}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          setContent(e.target.value)
        }
      />

      <div className="mb-3">
        {[1, 2, 3, 4, 5].map((p) => (
          <label key={p} className="block">
            <input
              type="radio"
              name="priority"
              value={p}
              checked={priority === String(p)}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setPriority(e.target.value)
              }
            />
            {" "}priority-{p}
          </label>
        ))}
      </div>

      <label className="block mb-1">Category:</label>
      <select
        className="w-full border p-2 mb-3"
        value={category}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          setCategory(e.target.value)
        }
      >
        <option value="">Select a category</option>
        <option>Work</option>
        <option>Personal</option>
        <option>Study</option>
      </select>

      <button className="w-full bg-blue-500 text-white py-2 rounded mb-2">
        {editingNote ? "Save Changes" : "Add Note"}
      </button>
      {editingNote && (
        <button
          type="button"
          className="w-full border border-gray-300 text-gray-700 py-2 rounded"
          onClick={onCancel}
        >Cancel</button>
      )}
    </form>
  );
}