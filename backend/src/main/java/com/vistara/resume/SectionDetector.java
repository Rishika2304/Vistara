package com.vistara.resume;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Component;

/** Splits resume text into sections such as EDUCATION, SKILLS and PROJECTS. */
@Component
public class SectionDetector {

    public static final String HEADER = "HEADER";

    private static final Map<String, List<String>> ALIASES = new LinkedHashMap<>();

    static {
        ALIASES.put("SUMMARY", List.of("career objective", "objective", "summary", "profile", "about me"));
        ALIASES.put("EDUCATION", List.of("education", "academic background", "academics"));
        ALIASES.put("SKILLS", List.of("technical skills", "skills", "key skills", "core skills"));
        ALIASES.put("PROJECTS", List.of("projects", "academic projects", "personal projects"));
        ALIASES.put("EXPERIENCE", List.of("work experience", "professional experience",
                "experience", "internships", "internship"));
        ALIASES.put("CERTIFICATIONS", List.of("certifications", "certificates", "courses"));
        ALIASES.put("COURSEWORK", List.of("relevant coursework", "coursework"));
        ALIASES.put("ACHIEVEMENTS", List.of("achievements", "awards", "honors"));
        ALIASES.put("LEADERSHIP", List.of("leadership & extracurriculars", "leadership",
                "extracurriculars", "extracurricular activities", "positions of responsibility"));
    }

    /** Returns section name to section text, in the order found. Text before the first heading is HEADER. */
    public Map<String, String> detect(String text) {
        Map<String, StringBuilder> builders = new LinkedHashMap<>();
        String current = HEADER;
        builders.put(current, new StringBuilder());

        if (text != null) {
            for (String line : text.split("\n")) {
                String heading = headingOf(line);
                if (heading != null) {
                    current = heading;
                    builders.computeIfAbsent(current, k -> new StringBuilder());
                } else {
                    builders.get(current).append(line).append('\n');
                }
            }
        }

        Map<String, String> result = new LinkedHashMap<>();
        builders.forEach((k, v) -> {
            String content = v.toString().trim();
            if (!content.isEmpty() || !k.equals(HEADER)) {
                result.put(k, content);
            }
        });
        return result;
    }

    private String headingOf(String line) {
        String t = line.trim();
        if (t.isEmpty() || t.length() > 45) {
            return null;
        }
        String normalized = t.toLowerCase().replaceAll("[^a-z& ]", " ").replaceAll("\\s+", " ").trim();
        if (normalized.isEmpty() || normalized.split(" ").length > 5) {
            return null;
        }
        boolean allCaps = t.equals(t.toUpperCase());
        for (Map.Entry<String, List<String>> e : ALIASES.entrySet()) {
            for (String alias : e.getValue()) {
                if (normalized.equals(alias) || (allCaps && normalized.startsWith(alias + " "))) {
                    return e.getKey();
                }
            }
        }
        return null;
    }
}