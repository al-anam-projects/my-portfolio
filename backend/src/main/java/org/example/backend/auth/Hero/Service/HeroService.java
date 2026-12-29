
package org.example.backend.auth.Hero.Service;

import lombok.RequiredArgsConstructor;

import org.example.backend.auth.Hero.dto.HeroRequestDTO;
import org.example.backend.auth.Hero.dto.HeroResponseDTO;
import org.example.backend.auth.Hero.entity.Hero;
import org.example.backend.auth.Hero.repo.HeroRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class HeroService {

    private final HeroRepository heroRepository;

    // =========================================
    // GET HERO CONTENT
    // =========================================

    @Transactional
    public HeroResponseDTO getHero() {

        Hero hero = heroRepository.findAll()
                .stream()
                .findFirst()
                .orElseGet(this::createDefaultHero);

        return mapToResponse(hero);
    }

    // =========================================
    // CREATE DEFAULT HERO
    // =========================================

    private Hero createDefaultHero() {

        Hero hero = new Hero();

        hero.setBrand("MZH");
        hero.setAvailability("Open to Software Developer Opportunities");
        hero.setEyebrow("HELLO, WELCOME TO MY PORTFOLIO");

        hero.setFirstName("Mohammed");
        hero.setLastName("Zaheer Hussain");
        hero.setHeadingSuffix(".");

        hero.setDesignation("Software Developer & AI Engineer");

        hero.setDescription(
                "I am a B.Tech graduate in Artificial Intelligence and Data Science, passionate about building modern software applications and intelligent AI-powered solutions."
        );

        hero.setTechnologyTags("Java, Spring Boot, React, AI / ML");

        hero.setPrimaryButtonText("Explore My Projects");
        hero.setPrimaryButtonLink("#projects");

        hero.setSecondaryButtonText("Download Resume");
        hero.setSecondaryButtonLink("/resume.pdf");

        hero.setGithub("https://github.com/YOUR_USERNAME");
        hero.setLinkedin("https://www.linkedin.com/in/YOUR_USERNAME/");
        hero.setEmail("YOUR_EMAIL@example.com");

        hero.setCardHeading("PERSONAL PROFILE");
        hero.setCardCaption("DEVELOPER IDENTITY");
        hero.setCardName("Mohammed Zaheer Hussain M.");
        hero.setCardRole("Software Developer & AI Engineer");
        hero.setCardLogo("MZH");
        hero.setCardFooter("Continuously Building & Learning");

        hero.setTechnologies(
                "Java | Primary Language | ☕\n" +
                        "Spring Boot | Backend Development | ⌘\n" +
                        "React.js | Frontend Development | ⚛\n" +
                        "Generative AI | AI Engineering | ✦"
        );

        hero.setFloatingCards(
                "Java | Backend | ☕\n" +
                        "AI & ML | Intelligence | ✦\n" +
                        "React | Frontend | ⚛"
        );

        hero.setShowAvailability(true);
        hero.setShowEyebrow(true);
        hero.setShowDescription(true);
        hero.setShowTechnologyTags(true);

        hero.setShowPrimaryButton(true);
        hero.setShowSecondaryButton(true);
        hero.setShowSocialLinks(true);

        hero.setShowProfileCard(true);
        hero.setShowFloatingCards(true);

        return heroRepository.save(hero);
    }

    // =========================================
    // UPDATE HERO CONTENT
    // =========================================

    @Transactional
    public HeroResponseDTO updateHero(HeroRequestDTO request) {

        Hero hero = heroRepository.findAll()
                .stream()
                .findFirst()
                .orElseGet(this::createDefaultHero);

        hero.setBrand(request.getBrand());
        hero.setAvailability(request.getAvailability());
        hero.setEyebrow(request.getEyebrow());

        hero.setFirstName(request.getFirstName());
        hero.setLastName(request.getLastName());
        hero.setHeadingSuffix(request.getHeadingSuffix());

        hero.setDesignation(request.getDesignation());
        hero.setDescription(request.getDescription());
        hero.setTechnologyTags(request.getTechnologyTags());

        hero.setPrimaryButtonText(request.getPrimaryButtonText());
        hero.setPrimaryButtonLink(request.getPrimaryButtonLink());

        hero.setSecondaryButtonText(request.getSecondaryButtonText());
        hero.setSecondaryButtonLink(request.getSecondaryButtonLink());

        hero.setGithub(request.getGithub());
        hero.setLinkedin(request.getLinkedin());
        hero.setEmail(request.getEmail());

        hero.setCardHeading(request.getCardHeading());
        hero.setCardCaption(request.getCardCaption());
        hero.setCardName(request.getCardName());
        hero.setCardRole(request.getCardRole());
        hero.setCardLogo(request.getCardLogo());
        hero.setCardFooter(request.getCardFooter());

        hero.setTechnologies(request.getTechnologies());
        hero.setFloatingCards(request.getFloatingCards());

        hero.setShowAvailability(request.isShowAvailability());
        hero.setShowEyebrow(request.isShowEyebrow());
        hero.setShowDescription(request.isShowDescription());
        hero.setShowTechnologyTags(request.isShowTechnologyTags());

        hero.setShowPrimaryButton(request.isShowPrimaryButton());
        hero.setShowSecondaryButton(request.isShowSecondaryButton());
        hero.setShowSocialLinks(request.isShowSocialLinks());

        hero.setShowProfileCard(request.isShowProfileCard());
        hero.setShowFloatingCards(request.isShowFloatingCards());

        Hero savedHero = heroRepository.save(hero);

        return mapToResponse(savedHero);
    }

    // =========================================
    // ENTITY TO RESPONSE DTO
    // =========================================

    private HeroResponseDTO mapToResponse(Hero hero) {

        return new HeroResponseDTO(
                hero.getId(),

                hero.getBrand(),
                hero.getAvailability(),
                hero.getEyebrow(),

                hero.getFirstName(),
                hero.getLastName(),
                hero.getHeadingSuffix(),

                hero.getDesignation(),
                hero.getDescription(),
                hero.getTechnologyTags(),

                hero.getPrimaryButtonText(),
                hero.getPrimaryButtonLink(),

                hero.getSecondaryButtonText(),
                hero.getSecondaryButtonLink(),

                hero.getGithub(),
                hero.getLinkedin(),
                hero.getEmail(),

                hero.getCardHeading(),
                hero.getCardCaption(),
                hero.getCardName(),
                hero.getCardRole(),
                hero.getCardLogo(),
                hero.getCardFooter(),

                hero.getTechnologies(),
                hero.getFloatingCards(),

                hero.isShowAvailability(),
                hero.isShowEyebrow(),
                hero.isShowDescription(),
                hero.isShowTechnologyTags(),

                hero.isShowPrimaryButton(),
                hero.isShowSecondaryButton(),
                hero.isShowSocialLinks(),

                hero.isShowProfileCard(),
                hero.isShowFloatingCards()
        );
    }
}
