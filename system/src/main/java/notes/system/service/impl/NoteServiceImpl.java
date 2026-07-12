package notes.system.service.impl;

import lombok.RequiredArgsConstructor;
import notes.system.dto.CreateNoteRequest;
import notes.system.dto.NoteResponse;
import notes.system.dto.UpdateNoteRequest;
import notes.system.entity.Note;
import notes.system.entity.User;
import notes.system.exception.ResourceNotFoundException;
import notes.system.exception.UserNotFoundException;
import notes.system.repository.NoteRepository;
import notes.system.repository.UserRepository;
import notes.system.service.CurrentUserService;
import notes.system.service.NoteService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NoteServiceImpl implements NoteService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;

    @Override
    public NoteResponse createNote(CreateNoteRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        Note note = Note.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .category(request.getCategory())
                .priority(request.getPriority())
                .user(user)
                .build();

        Note savedNote = noteRepository.save(note);

        return NoteResponse.builder()
                .id(savedNote.getId())
                .title(savedNote.getTitle())
                .content(savedNote.getContent())
                .category(savedNote.getCategory())
                .priority(savedNote.getPriority())
                .imagePath(savedNote.getImagePath())
                .createdAt(savedNote.getCreatedAt())
                .updatedAt(savedNote.getUpdatedAt())
                .build();
    }

    @Override
    public List<NoteResponse> getMyNotes(){
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User Not Found"));

        List<Note> notes = noteRepository.findByUser(user);

        return notes.stream()
                .map(note -> NoteResponse.builder()
                        .id(note.getId())
                        .title(note.getTitle())
                        .content(note.getContent())
                        .category(note.getCategory())
                        .priority(note.getPriority())
                        .imagePath(note.getImagePath())
                        .createdAt(note.getCreatedAt())
                        .updatedAt(note.getUpdatedAt())
                        .build())
                .toList();
    }

    @Override
    public NoteResponse getNoteById(Long id) {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User Not Found"));

        Note note = noteRepository.findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Note not found"));

        return NoteResponse.builder()
                .id(note.getId())
                .title(note.getTitle())
                .content(note.getContent())
                .category(note.getCategory())
                .priority(note.getPriority())
                .imagePath(note.getImagePath())
                .createdAt(note.getCreatedAt())
                .updatedAt(note.getUpdatedAt())
                .build();
    }

    @Override
    public NoteResponse updateNote(Long id, CreateNoteRequest request) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        System.out.println("ID Received = " + id);
        System.out.println("Exists = " + noteRepository.existsById(id));

        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note Not Found"));

        if (!note.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }



        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setCategory(request.getCategory());
        note.setPriority(request.getPriority());

        Note updated = noteRepository.save(note);

        return NoteResponse.builder()
                .id(updated.getId())
                .title(updated.getTitle())
                .content(updated.getContent())
                .category(updated.getCategory())
                .priority(updated.getPriority())
                .imagePath(updated.getImagePath())
                .createdAt(updated.getCreatedAt())
                .updatedAt(updated.getUpdatedAt())
                .build();
    }

    @Override
    public void deleteNote(Long id) {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        Note note = noteRepository.findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Note not found"));

        noteRepository.delete(note);
    }

    @Override
    public String uploadImage(Long id , MultipartFile file) {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        Note note = noteRepository.findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Note not found"));

        try {

            Path uploadPath = Paths.get(uploadDir);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String originalFileName = file.getOriginalFilename();

            String extension = "";

            if (originalFileName != null && originalFileName.contains(".")) {
                extension = originalFileName.substring(originalFileName.lastIndexOf("."));
            }

            String fileName = UUID.randomUUID() + extension;

            Path filePath = uploadPath.resolve(fileName);

            Files.copy(
                    file.getInputStream(),
                    filePath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            note.setImagePath("/uploads/notes/" + fileName);

            noteRepository.save(note);

            return note.getImagePath();

        } catch (IOException e) {
            throw new RuntimeException("Failed to upload image");
        }
    }

    @Override
    public Page<NoteResponse> searchNotes(
            String keyword,
            int page,
            int size,
            String sortBy,
            String direction
    ) {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Note> notes = noteRepository.searchNotes(
                user,
                keyword,
                pageable
        );

        return notes.map(note ->
                NoteResponse.builder()
                        .id(note.getId())
                        .title(note.getTitle())
                        .content(note.getContent())
                        .category(note.getCategory())
                        .priority(note.getPriority())
                        .imagePath(note.getImagePath())
                        .createdAt(note.getCreatedAt())
                        .updatedAt(note.getUpdatedAt())
                        .build()
        );
    }
}
