package notes.system.repository;

import notes.system.entity.Note;
import notes.system.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface NoteRepository extends JpaRepository<Note , Long> {

    List<Note> findByUser(User user);

    Optional<Note> findByIdAndUser(Long id, User user);

    @Query("""
    SELECT n FROM Note n
    WHERE n.user = :user
    AND (
        LOWER(n.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
        OR LOWER(n.content) LIKE LOWER(CONCAT('%', :keyword, '%'))
        OR LOWER(n.category) LIKE LOWER(CONCAT('%', :keyword, '%'))
    )
    """)
    Page<Note> searchNotes(
            @Param("user") User user,
            @Param("keyword") String keyword,
            Pageable pageable
    );
}
