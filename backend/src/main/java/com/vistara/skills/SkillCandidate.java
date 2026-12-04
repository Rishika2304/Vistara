package com.vistara.skills;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name = "skill_candidates")
public class SkillCandidate {

    public enum Status { PENDING, ACCEPTED, REJECTED }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String term;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private Status status = Status.PENDING;

    /** SHA-256 fingerprints of the job descriptions this term appeared in. */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "skill_candidate_docs", joinColumns = @JoinColumn(name = "candidate_id"))
    @Column(name = "doc_hash", nullable = false, length = 64)
    private Set<String> docHashes = new LinkedHashSet<>();

    @Column(name = "first_seen", nullable = false, updatable = false)
    private Instant firstSeen;

    protected SkillCandidate() {
    }

    public SkillCandidate(String term) {
        this.term = term;
    }

    @PrePersist
    void onCreate() {
        this.firstSeen = Instant.now();
    }

    /** Returns true if this job description had not been counted before. */
    public boolean addDocument(String docHash) {
        return docHashes.add(docHash);
    }

    public int documentCount() {
        return docHashes.size();
    }

    public void accept() {
        this.status = Status.ACCEPTED;
        this.docHashes.clear();
    }

    public void reject() {
        this.status = Status.REJECTED;
        this.docHashes.clear();
    }

    public Long getId() {
        return id;
    }

    public String getTerm() {
        return term;
    }

    public Status getStatus() {
        return status;
    }

    public Instant getFirstSeen() {
        return firstSeen;
    }
}