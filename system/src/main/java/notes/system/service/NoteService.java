package notes.system.service;

import notes.system.dto.CreateNoteRequest;
import notes.system.dto.NoteResponse;
import notes.system.dto.UpdateNoteRequest;
import org.springframework.data.domain.Page;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface NoteService {

    NoteResponse createNote(CreateNoteRequest request);

    List<NoteResponse> getMyNotes();

    NoteResponse getNoteById(Long id);

    NoteResponse updateNote(Long id, CreateNoteRequest request);

    void deleteNote(Long id);

    String uploadImage(Long noteId , MultipartFile file);

    Page<NoteResponse> searchNotes(
            String keyword,
            int page,
            int size,
            String sortBy,
            String direction
    );
}
