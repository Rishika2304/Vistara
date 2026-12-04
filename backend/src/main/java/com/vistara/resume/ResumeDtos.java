package com.vistara.resume;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public final class ResumeDtos {

    private ResumeDtos() {
    }

    public record ResumeSummary(Long id, String fileName, int charCount, String preview, Instant createdAt) {
    }

    public record ResumeDetail(Long id, String fileName, int charCount, String text, Instant createdAt) {
    }

    public record PasteResumeRequest(
            @NotBlank @Size(max = 150) String title,
            @NotBlank @Size(min = 50, max = 30000, message = "must be 50 to 30000 characters") String text) {
    }
}