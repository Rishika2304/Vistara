package com.vistara.resume;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class TextCleanerTest {

    private final TextCleaner cleaner = new TextCleaner();

    @Test
    void returnsEmptyForNull() {
        assertThat(cleaner.clean(null)).isEmpty();
    }

    @Test
    void normalizesLineEndingsAndNullChars() {
        assertThat(cleaner.clean("a\r\nb\u0000c")).isEqualTo("a\nbc");
    }

    @Test
    void joinsHyphenatedLineBreaks() {
        assertThat(cleaner.clean("contain-\nerization works")).isEqualTo("containerization works");
    }

    @Test
    void convertsBulletsToDash() {
        assertThat(cleaner.clean("\u2022 Built app\n\u25CF Led team")).isEqualTo("- Built app\n- Led team");
    }

    @Test
    void collapsesBlankLinesAndSpaces() {
        assertThat(cleaner.clean("a   b\n\n\n\n\nc")).isEqualTo("a b\n\nc");
    }

    @Test
    void dropsPageNumberLines() {
        assertThat(cleaner.clean("Java\nPage 1 of 2\nDocker")).isEqualTo("Java\nDocker");
    }
}