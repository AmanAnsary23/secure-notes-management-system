import { Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { deleteNote } from "../services/noteService";

function NoteCard({ note, onDelete, onEdit }) {

  const priorityColor = {
    High: "bg-red-500",
    Medium: "bg-yellow-500 text-black",
    Low: "bg-green-500",
  };

  const handleDelete = async () => {

    if (!window.confirm("Delete this note?")) {
      return;
    }

    try {

      await deleteNote(note.id);

      toast.success("Note Deleted");

      onDelete();

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Delete Failed"
      );

    }

  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B] transition duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-2xl hover:shadow-blue-500/10">

      {note.imagePath && (
        <img
          src={`http://localhost:8080${note.imagePath}`}
          alt={note.title}
          className="w-full h-40 object-cover border-4 border-red-500"
          onLoad={() => console.log("Image Loaded")}
          onError={(e) => {
            console.log("Image Error");
            console.log(e.target.src);
          }}
        />
      )}



      <div className="p-6">

        <div className="flex items-start justify-between">

          <h2 className="text-2xl font-semibold text-white">
            {note.title}
          </h2>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${priorityColor[note.priority]}`}
          >
            {note.priority}
          </span>

        </div>

        <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-slate-400">
          {note.content}
        </p>

        <div className="mt-6 flex items-center justify-between">

          <span className="rounded-full bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-300">
            {note.category}
          </span>

          <div className="flex gap-3">

            <button
              onClick={() => onEdit(note)}
              className="rounded-xl bg-[#0F172A] p-3 text-slate-300 transition hover:bg-[#2563EB] hover:text-white"
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={handleDelete}
              className="rounded-xl bg-[#0F172A] p-3 text-slate-300 transition hover:bg-red-500 hover:text-white"
            >
              <Trash2 size={18} />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default NoteCard;