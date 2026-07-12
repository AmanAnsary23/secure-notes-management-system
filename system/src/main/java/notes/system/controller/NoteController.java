package notes.system.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import notes.system.dto.ApiResponse;
import notes.system.dto.CreateNoteRequest;
import notes.system.dto.NoteResponse;
import notes.system.service.NoteService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    @PostMapping
    public ResponseEntity<NoteResponse> createNote(
            @Valid @RequestBody CreateNoteRequest request
    ) {

        return ResponseEntity.ok(
                noteService.createNote(request)
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<NoteResponse> getNoteById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                noteService.getNoteById(id)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteNote(
            @PathVariable Long id
    ) {

        noteService.deleteNote(id);

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Note deleted successfully")
                        .build()
        );
    }

    @PostMapping("/{id}/image")
    public ResponseEntity<ApiResponse<String>> uploadImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file
    ) {

        String imagePath = noteService.uploadImage(id, file);

        return ResponseEntity.ok(
                ApiResponse.<String>builder()
                        .success(true)
                        .message("Image uploaded successfully")
                        .data(imagePath)
                        .build()
        );
    }

    @GetMapping("/search")
    public ResponseEntity<Page<NoteResponse>> searchNotes(

            @RequestParam(defaultValue = "") String keyword,

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "10") int size,

            @RequestParam(defaultValue = "createdAt") String sortBy,

            @RequestParam(defaultValue = "desc") String direction
    ) {

        return ResponseEntity.ok(
                noteService.searchNotes(
                        keyword,
                        page,
                        size,
                        sortBy,
                        direction
                )
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<NoteResponse> updateNote(
            @PathVariable Long id,
            @Valid @RequestBody CreateNoteRequest request
    ) {

        return ResponseEntity.ok(
                noteService.updateNote(id, request)
        );
    }
}
