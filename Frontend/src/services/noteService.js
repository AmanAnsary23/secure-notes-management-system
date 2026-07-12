import api from "./axios";

export const createNote = async (request) => {

    const response = await api.post(
        "/notes",
        request
    );

    return response.data;
};

export const uploadNoteImage = async (noteId, image) => {

    const formData = new FormData();

    formData.append("file", image);

    const response = await api.post(
        `/notes/${noteId}/image`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const deleteNote = async (id) => {

    const response = await api.delete(`/notes/${id}`);

    return response.data;
};

export const updateNote = async (id, data) => {
  const response = await api.put(`/notes/${id}`, data);
  return response.data;
};

export const getAllNotes = async (keyword = "") => {

    const response = await api.get("/notes/search", {
        params: {
            keyword,
        },
    });

    return response.data;
};