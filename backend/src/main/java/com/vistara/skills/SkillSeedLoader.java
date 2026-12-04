package com.vistara.skills;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

/** On first start, loads skills-seed.json into the skills table. Does nothing if skills already exist. */
@Component
public class SkillSeedLoader implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(SkillSeedLoader.class);

    record SeedEntry(String name, String category, List<String> synonyms) {
    }

    private final SkillRepository skillRepository;
    private final ObjectMapper objectMapper;

    public SkillSeedLoader(SkillRepository skillRepository, ObjectMapper objectMapper) {
        this.skillRepository = skillRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(ApplicationArguments args) throws IOException {
        if (skillRepository.count() > 0) {
            log.info("Skills table already has {} skills, seed not loaded", skillRepository.count());
            return;
        }
        List<SeedEntry> entries;
        try (InputStream in = new ClassPathResource("skills-seed.json").getInputStream()) {
            entries = objectMapper.readValue(in,
                    objectMapper.getTypeFactory().constructCollectionType(List.class, SeedEntry.class));
        }
        List<Skill> skills = new ArrayList<>();
        for (SeedEntry e : entries) {
            Set<String> synonyms = new LinkedHashSet<>();
            synonyms.add(e.name().toLowerCase());
            if (e.synonyms() != null) {
                e.synonyms().forEach(s -> synonyms.add(s.toLowerCase().trim()));
            }
            skills.add(new Skill(e.name(), e.category(), synonyms, Skill.Source.SEED));
        }
        skillRepository.saveAll(skills);
        log.info("Loaded {} skills from the seed catalog", skills.size());
    }
}