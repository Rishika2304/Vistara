package com.vistara.resume;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "resumes", indexes = @Index(name = "idx_resumes_user", columnList = "user_id"))
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "file_name", nullable = false, length = 200)
    private String fileName;

    @Column(name = "text_content", nullable = false, columnDefinition = "LONGTEXT")
    private String textContent;

    @Column(name = "char_count", nullable = false)
    private int charCount;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected Resume() {
    }

    public Resume(Long userId, String fileName, String textContent) {
        this.userId = userId;
        this.fileName = fileName;
        this.textContent = textContent;
        this.charCount = textContent.length();
    }

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFileName() {
        return fileName;
    }

    public String getTextContent() {
        return textContent;
    }

    public int getCharCount() {
        return charCount;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}