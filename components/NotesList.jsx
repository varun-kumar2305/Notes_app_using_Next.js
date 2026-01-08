export default function NotesList({ notes, onEdit, onDelete }) {
  if (!notes.length) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No notes yet. Create your first note ✨
      </div>
    );
  }

  return (
    <div className="grid gap-4 auto-rows-max">
      {notes.map(note => (
        <div
          key={note._id}
          className="bg-white border rounded-xl p-4 shadow-sm
                     hover:shadow-md transition relative group"
        >
          <h3 className="font-semibold text-lg">{note.title}</h3>

          <p className="text-sm text-gray-500">
            {new Date(note.createdAt).toLocaleString()}
          </p>

          <p className="mt-2 text-gray-700">{note.content}</p>

          {/* Actions */}
          <div className="absolute top-3 right-3 flex gap-2
                          opacity-0 group-hover:opacity-100 transition">
            <button
              onClick={() => onEdit(note)}
              className="rounded-lg py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(note._id)}
              className="rounded-lg py-1.5 px-3 bg-red-600 hover:bg-red-700 text-white text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
