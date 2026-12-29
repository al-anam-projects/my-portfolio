
package org.example.backend.skills.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;

import org.example.backend.skills.dto.SkillsDto;
import org.example.backend.skills.entity.Skills;
import org.example.backend.skills.repo.SkillsRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SkillsService {

    private final SkillsRepository skillsRepository;

    private final tools.jackson.databind.ObjectMapper jackson3Mapper;

    private final com.fasterxml.jackson.databind.ObjectMapper jackson2Mapper =
            new com.fasterxml.jackson.databind.ObjectMapper();

    public SkillsService(
            SkillsRepository skillsRepository,
            tools.jackson.databind.ObjectMapper jackson3Mapper
    ) {
        this.skillsRepository = skillsRepository;
        this.jackson3Mapper = jackson3Mapper;
    }

    // =====================================
    // GET SKILLS
    // =====================================

    @Transactional
    public SkillsDto getSkills() {

        Skills skills = skillsRepository.findFirstByOrderByIdAsc()
                .orElseGet(this::createDefaultSkills);

        return convertToDto(skills);
    }

    // =====================================
    // CREATE DEFAULT SKILLS
    // =====================================

    private Skills createDefaultSkills() {

        Skills skills = new Skills();

        skills.setSectionEyebrow("MY TECHNICAL EXPERTISE");
        skills.setSectionTitle("Skills &");
        skills.setSectionTitleHighlight("Technologies");

        skills.setSectionDescription(
                "Technologies, programming languages and tools " +
                        "I work with while developing applications, " +
                        "analyzing data and exploring AI engineering."
        );

        skills.setLearningJourney("Continuous Learning Journey");

        skills.setCategories(
                JsonNodeFactory.instance.arrayNode()
        );

        return skillsRepository.save(skills);
    }

    // =====================================
    // UPDATE SKILLS
    // =====================================

    @Transactional
    public SkillsDto updateSkills(SkillsDto request) {

        Skills existing = skillsRepository
                .findFirstByOrderByIdAsc()
                .orElseGet(Skills::new);

        existing.setSectionEyebrow(request.getSectionEyebrow());
        existing.setSectionTitle(request.getSectionTitle());

        existing.setSectionTitleHighlight(
                request.getSectionTitleHighlight()
        );

        existing.setSectionDescription(
                request.getSectionDescription()
        );

        existing.setLearningJourney(
                request.getLearningJourney()
        );

        existing.setCategories(
                convertToJackson2(request.getCategories())
        );

        Skills saved = skillsRepository.save(existing);

        return convertToDto(saved);
    }

    // =====================================
    // JACKSON 3 -> JACKSON 2
    // DTO TO ENTITY
    // =====================================

    private com.fasterxml.jackson.databind.JsonNode convertToJackson2(
            tools.jackson.databind.JsonNode node
    ) {

        if (node == null) {
            return JsonNodeFactory.instance.arrayNode();
        }

        try {
            return jackson2Mapper.readTree(node.toString());
        } catch (JsonProcessingException e) {
            throw new IllegalArgumentException(
                    "Failed to convert JSON from Jackson 3 to Jackson 2",
                    e
            );
        }
    }

    // =====================================
    // JACKSON 2 -> JACKSON 3
    // ENTITY TO DTO
    // =====================================

    private tools.jackson.databind.JsonNode convertToJackson3(
            com.fasterxml.jackson.databind.JsonNode node
    ) {

        if (node == null) {
            return jackson3Mapper.createArrayNode();
        }

        return jackson3Mapper.readTree(node.toString());
    }

    // =====================================
    // ENTITY TO DTO
    // =====================================

    private SkillsDto convertToDto(Skills skills) {

        SkillsDto dto = new SkillsDto();

        dto.setId(skills.getId());
        dto.setSectionEyebrow(skills.getSectionEyebrow());
        dto.setSectionTitle(skills.getSectionTitle());

        dto.setSectionTitleHighlight(
                skills.getSectionTitleHighlight()
        );

        dto.setSectionDescription(
                skills.getSectionDescription()
        );

        dto.setLearningJourney(
                skills.getLearningJourney()
        );

        dto.setCategories(
                convertToJackson3(skills.getCategories())
        );

        return dto;
    }
}
