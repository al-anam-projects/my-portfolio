
package org.example.backend.about.service;

import lombok.RequiredArgsConstructor;
import org.example.backend.about.dto.AboutRequestDTO;
import org.example.backend.about.dto.AboutResponseDTO;
import org.example.backend.about.entity.About;
import org.example.backend.about.repo.AboutRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AboutService {

    private final AboutRepository aboutRepository;

    // =========================================
    // GET ABOUT CONTENT
    // =========================================

    @Transactional
    public AboutResponseDTO getAbout() {

        About about = aboutRepository
                .findFirstByOrderByIdAsc()
                .orElseGet(this::createDefaultAbout);

        return mapToResponse(about);
    }

    // =========================================
    // CREATE DEFAULT ABOUT CONTENT
    // =========================================

    private About createDefaultAbout() {

        About about = new About();

        about.setSectionEyebrow("GET TO KNOW ME");
        about.setSectionTitle("About");
        about.setSectionTitleHighlight("Me");

        about.setSectionDescription(
                "A little about my background, technical interests and the direction I am working towards."
        );

        about.setIntroLabel("WHO I AM");
        about.setIntroHeading("Building technology");
        about.setIntroHeadingSecond("that solves");
        about.setIntroHeadingHighlight(" real problems.");

        // Paragraphs
        about.setParagraphs(List.of(
                "I am Mohammed Zaheer Hussain M., a B.Tech graduate in Artificial Intelligence and Data Science, currently working as a Data Analyst.",
                "My work involves business data analysis, Excel and Power BI reporting. Alongside my professional role, I build full-stack applications using Java, Spring Boot, React.js and PostgreSQL.",
                "I am also exploring Machine Learning, Deep Learning, Large Language Models and Retrieval-Augmented Generation (RAG) to develop practical AI-powered applications."
        ));

        // Career Goal
        about.setCareerGoal(Map.<String, Object>of(
                "icon", "◎",
                "label", "MY CAREER GOAL",
                "title", "Software Developer & AI Engineer",
                "description", "Building scalable software systems and intelligent AI solutions while continuously improving my engineering skills."
        ));

        // Personal Details
        about.setDetails(List.of(
                Map.<String, Object>of(
                        "label", "Education",
                        "value", "B.Tech – AI & Data Science"
                ),
                Map.<String, Object>of(
                        "label", "Experience",
                        "value", "Data Analyst"
                ),
                Map.<String, Object>of(
                        "label", "Location",
                        "value", "Tuticorin, Tamil Nadu"
                ),
                Map.<String, Object>of(
                        "label", "Career Focus",
                        "value", "Software Development & AI"
                )
        ));

        // Expertise
        about.setExpertiseEyebrow("WHAT I DO");
        about.setExpertiseTitle("My Expertise");

        // Highlights
        about.setHighlights(List.of(

                Map.<String, Object>of(
                        "number", "01",
                        "icon", "</>",
                        "title", "Software Development",
                        "description", "Building full-stack applications using Java, Spring Boot, React.js, PostgreSQL and REST APIs.",
                        "tags", List.of("Java", "Spring Boot", "React.js")
                ),

                Map.<String, Object>of(
                        "number", "02",
                        "icon", "AI",
                        "title", "Artificial Intelligence",
                        "description", "Learning Machine Learning, LLMs, RAG and AI-powered application development.",
                        "tags", List.of("Machine Learning", "LLMs", "RAG")
                ),

                Map.<String, Object>of(
                        "number", "03",
                        "icon", "DB",
                        "title", "Data & Analytics",
                        "description", "Working with business data, Excel, Power BI dashboards and database management.",
                        "tags", List.of("Power BI", "Excel", "SQL")
                ),

                Map.<String, Object>of(
                        "number", "04",
                        "icon", "ED",
                        "title", "Academic Foundation",
                        "description", "B.Tech in Artificial Intelligence and Data Science with a CGPA of 8.41.",
                        "tags", List.of("B.Tech", "AI & Data Science", "8.41 CGPA")
                )
        ));

        // Education
        about.setEducationEyebrow("ACADEMIC BACKGROUND");

        about.setInstitution(
                "B.S. Abdur Rahman Crescent Institute of Science & Technology"
        );

        about.setDegree(
                "B.Tech – Artificial Intelligence and Data Science"
        );

        about.setEducationDuration("2022–2026");
        about.setCgpa("8.41");
        about.setCgpaLabel("CGPA");
        about.setEducationIcon("ED");

        // Bottom Message
        about.setBottomMessage(
                "Learning continuously. Building practically. Growing professionally."
        );

        // Section Visibility
        about.setShowSectionHeader(true);
        about.setShowIntroduction(true);
        about.setShowCareerGoal(true);
        about.setShowPersonalDetails(true);
        about.setShowExpertise(true);
        about.setShowEducation(true);
        about.setShowBottomMessage(true);

        return aboutRepository.save(about);
    }

    // =========================================
    // UPDATE ABOUT CONTENT
    // =========================================

    @Transactional
    public AboutResponseDTO updateAbout(AboutRequestDTO request) {

        About about = aboutRepository
                .findFirstByOrderByIdAsc()
                .orElseGet(this::createDefaultAbout);

        BeanUtils.copyProperties(request, about);

        About updatedAbout = aboutRepository.save(about);

        return mapToResponse(updatedAbout);
    }

    // =========================================
    // MAP ENTITY TO RESPONSE DTO
    // =========================================

    private AboutResponseDTO mapToResponse(About about) {

        AboutResponseDTO response = new AboutResponseDTO();

        BeanUtils.copyProperties(about, response);

        response.setId(about.getId());

        return response;
    }
}
