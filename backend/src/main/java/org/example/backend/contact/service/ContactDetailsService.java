
package org.example.backend.contact.service;


import org.example.backend.contact.dto.ContactDetailsDto;
import org.example.backend.contact.dto.ContactDetailsRequest;
import org.example.backend.contact.entity.ContactDetails;
import org.example.backend.contact.repo.ContactDetailsRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContactDetailsService {

    private final ContactDetailsRepository repository;

    public ContactDetailsService(ContactDetailsRepository repository) {
        this.repository = repository;
    }

    // =========================================
    // GET PUBLIC CONTACT DETAILS
    // =========================================

    @Transactional(readOnly = true)
    public ContactDetailsDto getPublicContactDetails() {

        return repository.findFirstByOrderByIdAsc()
                .map(this::mapToDto)
                .orElse(null);
    }

    // =========================================
    // GET ADMIN CONTACT DETAILS
    // =========================================

    @Transactional(readOnly = true)
    public ContactDetailsDto getAdminContactDetails() {

        return repository.findFirstByOrderByIdAsc()
                .map(this::mapToDto)
                .orElse(null);
    }

    // =========================================
    // CREATE OR UPDATE CONTACT DETAILS
    // =========================================

    @Transactional
    public ContactDetailsDto saveContactDetails(
            ContactDetailsRequest request
    ) {

        ContactDetails contact = repository
                .findFirstByOrderByIdAsc()
                .orElseGet(ContactDetails::new);

        contact.setEmail(clean(request.email()));
        contact.setPhone(clean(request.phone()));
        contact.setWhatsapp(clean(request.whatsapp()));
        contact.setLocation(clean(request.location()));
        contact.setGithubUrl(clean(request.githubUrl()));
        contact.setLinkedinUrl(clean(request.linkedinUrl()));
        contact.setProfessionalFocus(clean(request.professionalFocus()));

        contact.setOpenToOpportunities(
                request.openToOpportunities() != null
                        ? request.openToOpportunities()
                        : true
        );

        ContactDetails saved = repository.save(contact);

        return mapToDto(saved);
    }

    // =========================================
    // ENTITY TO DTO
    // =========================================

    private ContactDetailsDto mapToDto(ContactDetails contact) {

        return new ContactDetailsDto(
                contact.getId(),
                contact.getEmail(),
                contact.getPhone(),
                contact.getWhatsapp(),
                contact.getLocation(),
                contact.getGithubUrl(),
                contact.getLinkedinUrl(),
                contact.getProfessionalFocus(),
                contact.getOpenToOpportunities()
        );
    }

    // =========================================
    // CLEAN INPUT
    // =========================================

    private String clean(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        return value.trim();
    }
}
