package notes.system.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NoteResponse {

    private Long id;

    private String title;

    private String content;

    private String category;

    private String priority;

    private String imagePath;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
