"use client";
import { useState, useEffect } from "react";

export default function NoteForm({ onSave, note }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ title, content });
    setTitle("");
    setContent("");
  };

  const isDisabled = !title.trim() || !content.trim();

  return (
    <div className="mb-6">
      <div className="bg-white border rounded-xl shadow-sm p-5 transition-all">
        <h2 className="text-lg font-semibold mb-4">
          {note ? "Edit Note" : "Create a New Note"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 outline-none
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Content
            </label>
            <textarea
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full rounded-lg border px-3 py-2 outline-none
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                         transition resize-none"
              required
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isDisabled}
              className={`px-5 py-2 rounded-lg font-medium transition 
                ${
                  isDisabled
                    ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                    : note
                    ? "bg-yellow-500 hover:bg-yellow-600 text-white cursor-pointer"
                    : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                }`}
            >
              {note ? "Update Note" : "Add Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
