import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CreateNoteModal from "../components/CreateNoteModal";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";

import { getAllNotes } from "../services/noteService";

function Dashboard() {

  const [notes, setNotes] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    fetchNotes();
  }, [keyword]);

  const fetchNotes = async () => {

    try {

      const response = await getAllNotes(keyword);

      setNotes(response.content);

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Failed to fetch notes"
      );

    }

  };

  return (

    <div className="flex h-screen bg-[#0F172A]">

      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">

        <Navbar
          onCreate={() => {
            setSelectedNote(null);
            setOpenModal(true);
          }}
        />

        <main className="flex-1 overflow-y-auto p-8">

          <CreateNoteModal
            open={openModal}
            note={selectedNote}
            onClose={() => {
              setOpenModal(false);
              setSelectedNote(null);
            }}
            onSuccess={fetchNotes}
          />

          <div className="mb-8">

            <h2 className="text-4xl font-bold text-white">
              Dashboard
            </h2>

            <p className="mt-2 text-slate-400">
              Manage all your notes from one place.
            </p>

          </div>

          <div className="my-6">

            <input
              type="text"
              placeholder="Search notes..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full rounded-xl border border-[#334155] bg-[#1E293B] px-5 py-3 text-white outline-none focus:border-blue-500"
            />

          </div>

          {notes.length === 0 ? (

            <div className="mt-32 flex flex-col items-center justify-center">

              <h2 className="text-3xl font-bold text-white">
                No Notes Found
              </h2>

              <p className="mt-3 text-slate-400">
                Create your first note to get started.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">

              {notes.map((note) => (

                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={fetchNotes}
                  onEdit={(note) => {
                    setSelectedNote(note);
                    setOpenModal(true);
                  }}
                />

              ))}

            </div>

          )}

        </main>

      </div>

    </div>

  );
}

export default Dashboard;