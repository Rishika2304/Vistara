package com.vistara.resume;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.Map;
import org.junit.jupiter.api.Test;

class SectionDetectorTest {

    private final SectionDetector detector = new SectionDetector();

    private static final String SAMPLE = String.join("\n",
            "RISHIKA RAGHUVANSHI", "mail@example.com",
            "CAREER OBJECTIVE", "Final-year student",
            "EDUCATION", "B.Tech GLA University",
            "TECHNICAL SKILLS", "Java, Docker",
            "PROJECTS", "MedClear app",
            "CERTIFICATIONS (NPTEL)", "Software Engineering");

    @Test
    void findsAllSections() {
        Map<String, String> sections = detector.detect(SAMPLE);
        assertThat(sections.keySet()).contains("HEADER", "SUMMARY", "EDUCATION", "SKILLS", "PROJECTS", "CERTIFICATIONS");
    }

    @Test
    void keepsContentUnderTheRightHeading() {
        Map<String, String> sections = detector.detect(SAMPLE);
        assertThat(sections.get("SKILLS")).contains("Java").doesNotContain("MedClear");
        assertThat(sections.get("PROJECTS")).contains("MedClear");
    }

    @Test
    void doesNotTreatNormalSentencesAsHeadings() {
        Map<String, String> sections = detector.detect("EDUCATION\nExperience with Java in projects\nBuilt projects");
        assertThat(sections.keySet()).containsExactly("EDUCATION");
    }

    @Test
    void handlesEmptyInput() {
        assertThat(detector.detect("")).isEmpty();
        assertThat(detector.detect(null)).isEmpty();
    }
}