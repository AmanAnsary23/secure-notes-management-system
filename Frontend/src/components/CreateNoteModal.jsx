import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import {
    createNote,
    updateNote,
    uploadNoteImage
} from "../services/noteService";

function CreateNoteModal({
    open,
    onClose,
    onSuccess,
    note
}) {

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: "",
        priority: "Medium"
    });

    const [image, setImage] = useState(null);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    useEffect(() => {

        if (note) {

            setFormData({
                title: note.title,
                content: note.content,
                category: note.category,
                priority: note.priority,
            });

        } else {

            setFormData({
                title: "",
                content: "",
                category: "",
                priority: "Medium",
            });

        }

    }, [note]);

    if (!open) return null;

    const handleSubmit = async () => {

        try {

            const request = {
                title: formData.title,
                content: formData.content,
                category: formData.category,
                priority: formData.priority
            };

            let savedNote;

            if (note) {

                savedNote = await updateNote(note.id, request);

                if (image) {
                    await uploadNoteImage(note.id, image);
                }

                toast.success("Note Updated");

            } else {

                savedNote = await createNote(request);

                if (image) {
                    await uploadNoteImage(savedNote.id, image);
                }

                toast.success("Note Created");
            }

            onSuccess();

            onClose();

        } catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message || "Failed to create note"
            );

        }

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

            <div className="w-full max-w-xl rounded-2xl border border-[#334155] bg-[#111827] p-8">

                <div className="mb-8 flex items-center justify-between">

                    <h2 className="text-2xl font-bold text-white">
                        Create Note
                    </h2>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-[#1E293B]"
                    >
                        <X className="text-white" />
                    </button>

                </div>

                <div className="space-y-5">

                    <input
                        name="title"
                        placeholder="Title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#334155] bg-[#1E293B] p-4 text-white outline-none focus:border-blue-500"
                    />

                    <textarea
                        rows="5"
                        name="content"
                        placeholder="Write your note..."
                        value={formData.content}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#334155] bg-[#1E293B] p-4 text-white outline-none focus:border-blue-500"
                    />

                    <div className="grid grid-cols-2 gap-5">

                        <input
                            name="category"
                            placeholder="Category"
                            value={formData.category}
                            onChange={handleChange}
                            className="rounded-xl border border-[#334155] bg-[#1E293B] p-4 text-white outline-none focus:border-blue-500"
                        />

                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            className="rounded-xl border border-[#334155] bg-[#1E293B] p-4 text-white outline-none focus:border-blue-500"
                        >
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                        </select>

                    </div>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                        className="block w-full text-slate-300"
                    />

                    <div className="flex justify-end gap-4">

                        <button
                            onClick={onClose}
                            className="rounded-xl border border-[#334155] px-6 py-3 text-white"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={handleSubmit}
                            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Create Note
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default CreateNoteModal;