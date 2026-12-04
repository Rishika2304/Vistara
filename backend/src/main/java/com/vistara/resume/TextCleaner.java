package com.vistara.resume;

import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Component;

/** Cleans messy text extracted from a PDF so later steps see consistent input. */
@Component
public class TextCleaner {

    public String clean(String raw) {
        if (raw == null) {
            return "";
        }
        String s = raw.replace("\u0000", "")
                .replace("\r\n", "\n")
                .replace('\r', '\n')
                .replace('\u00A0', ' ');

        // "contain-\nerization" -> "containerization"
        s = s.replaceAll("(?<=[a-z])-\\n(?=[a-z])", "");

        // bullet characters -> "- "
        s = s.replaceAll("(?m)^[ \\t]*[\u2022\u25CF\u25AA\u25E6\u2023]\\s*", "- ");

        List<String> lines = new ArrayList<>();
        for (String line : s.split("\n", -1)) {
            String t = line.replaceAll("[ \\t]+", " ").trim();
            if (isPageNumber(t)) {
                continue;
            }
            lines.add(t);
        }
        return String.join("\n", lines).replaceAll("\\n{3,}", "\n\n").trim();
    }

    private boolean isPageNumber(String line) {
        return line.matches("(?i)(page\\s*)?\\d{1,2}(\\s*(of|/)\\s*\\d{1,2})?");
    }
}