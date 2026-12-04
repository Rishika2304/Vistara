package com.vistara.skills;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SkillCandidateRepository extends JpaRepository<SkillCandidate, Long> {

    Optional<SkillCandidate> findByTerm(String term);

    List<SkillCandidate> findByStatus(SkillCandidate.Status status);
}