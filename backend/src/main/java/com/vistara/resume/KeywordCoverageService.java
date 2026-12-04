package com.vistara.resume;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.springframework.stereotype.Service;

/** Keyword and section coverage: the 25% part of the Vistara match score. */
@Service
public class KeywordCoverageService {

    private static final int MAX_KEYWORDS = 25;
    private static final List<String> REQUIRED_SECTIONS = List.of("EDUCATION", "SKILLS", "PROJECTS", "EXPERIENCE");
    private static final double KEYWORD_WEIGHT = 0.75;
    private static final double SECTION_WEIGHT = 0.25;
    private static final Pattern TOKEN = Pattern.compile("[a-z0-9][a-z0-9+#.]*");

    private static final Set<String> STOPWORDS = Set.of(
            "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "in", "is", "it", "of", "on", "or",
            "the", "to", "we", "with", "you", "your", "our", "will", "have", "has", "that", "this", "their",
            "who", "can", "not", "all", "any", "such", "using", "use", "good", "strong", "knowledge", "ability",
            "experience", "skills", "work", "working", "team", "looking", "required", "preferred", "must",
            "should", "etc", "also", "other", "well", "new", "role", "join", "company", "years", "year",
            "candidate", "candidates", "responsibilities", "requirements", "about", "into", "more", "than");

    private final SectionDetector sectionDetector;

    public KeywordCoverageService(SectionDetector sectionDetector) {
        this.sectionDetector = sectionDetector;
    }

    public record Result(
            double score,
            double keywordCoverage,
            double sectionCoverage,
            List<String> matchedKeywords,
            List<String> missingKeywords,
            List<String> missingSections) {
    }

    public Result score(String resumeText, String jobDescription) {
        List<String> keywords = topKeywords(jobDescription);
        Set<String> resumeTokens = new HashSet<>(tokens(resumeText));

        List<String> matched = new ArrayList<>();
        List<String> missing = new ArrayList<>();
        for (String k : keywords) {
            (resumeTokens.contains(k) ? matched : missing).add(k);
        }
        double keywordCoverage = keywords.isEmpty() ? 0 : 100.0 * matched.size() / keywords.size();

        Set<String> found = sectionDetector.detect(resumeText).keySet();
        List<String> missingSections = new ArrayList<>();
        for (String s : REQUIRED_SECTIONS) {
            if (!found.contains(s)) {
                missingSections.add(s);
            }
        }
        double sectionCoverage = 100.0 * (REQUIRED_SECTIONS.size() - missingSections.size()) / REQUIRED_SECTIONS.size();

        double score = KEYWORD_WEIGHT * keywordCoverage + SECTION_WEIGHT * sectionCoverage;
        return new Result(round(score), round(keywordCoverage), round(sectionCoverage),
                matched, missing, missingSections);
    }

    private List<String> topKeywords(String jobDescription) {
        Map<String, Integer> counts = new HashMap<>();
        for (String t : tokens(jobDescription)) {
            if (t.length() < 2 && !t.equals("c")) {
                continue;
            }
            if (STOPWORDS.contains(t) || t.matches("\\d+")) {
                continue;
            }
            counts.merge(t, 1, Integer::sum);
        }
        return counts.entrySet().stream()
                .sorted((a, b) -> {
                    int byCount = Integer.compare(b.getValue(), a.getValue());
                    return byCount != 0 ? byCount : a.getKey().compareTo(b.getKey());
                })
                .limit(MAX_KEYWORDS)
                .map(Map.Entry::getKey)
                .toList();
    }

    private List<String> tokens(String text) {
        List<String> out = new ArrayList<>();
        if (text == null) {
            return out;
        }
        Matcher m = TOKEN.matcher(text.toLowerCase());
        while (m.find()) {
            String t = m.group();
            while (t.endsWith(".")) {
                t = t.substring(0, t.length() - 1);
            }
            if (!t.isEmpty()) {
                out.add(t);
            }
        }
        return out;
    }

    private double round(double v) {
        return Math.round(v * 10.0) / 10.0;
    }
}