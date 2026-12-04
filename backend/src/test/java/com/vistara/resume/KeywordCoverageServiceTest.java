package com.vistara.resume;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class KeywordCoverageServiceTest {

    private final KeywordCoverageService service = new KeywordCoverageService(new SectionDetector());

    private static final String JD = "Looking for Java developer with Spring Boot, Docker and MySQL experience";

    private static final String RESUME = String.join("\n",
            "EDUCATION", "B.Tech",
            "SKILLS", "Java developer. Spring Boot and Docker.",
            "PROJECTS", "App",
            "EXPERIENCE", "Intern");

    @Test
    void findsMatchedAndMissingKeywords() {
        KeywordCoverageService.Result r = service.score(RESUME, JD);
        assertThat(r.matchedKeywords()).contains("java", "spring", "boot", "docker", "developer");
        assertThat(r.missingKeywords()).containsExactly("mysql");
    }

    @Test
    void fullSectionsGiveFullSectionCoverage() {
        KeywordCoverageService.Result r = service.score(RESUME, JD);
        assertThat(r.sectionCoverage()).isEqualTo(100.0);
        assertThat(r.missingSections()).isEmpty();
    }

    @Test
    void reportsMissingSections() {
        KeywordCoverageService.Result r = service.score("SKILLS\nJava", JD);
        assertThat(r.missingSections()).containsExactly("EDUCATION", "PROJECTS", "EXPERIENCE");
        assertThat(r.sectionCoverage()).isEqualTo(25.0);
    }

    @Test
    void emptyJobDescriptionGivesZeroKeywordCoverage() {
        assertThat(service.score(RESUME, "").keywordCoverage()).isEqualTo(0.0);
    }
}