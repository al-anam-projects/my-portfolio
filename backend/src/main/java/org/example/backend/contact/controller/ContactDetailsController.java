
package org.example.backend.contact.controller;

import jakarta.validation.Valid;


import org.example.backend.contact.dto.ContactDetailsDto;
import org.example.backend.contact.dto.ContactDetailsRequest;
import org.example.backend.contact.service.ContactDetailsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/zaheer-portfolio")
@CrossOrigin(
        origins = {
                "http://localhost:5173",
                "http://127.0.0.1:5173"
        }
)
public class ContactDetailsController {

    private final ContactDetailsService service;

    public ContactDetailsController(ContactDetailsService service) {
        this.service = service;
    }

    // =========================================
    // PUBLIC: GET CONTACT DETAILS
    // =========================================

    @GetMapping("/contact")
    public ResponseEntity<ContactDetailsDto> getPublicContactDetails() {

        ContactDetailsDto response =
                service.getPublicContactDetails();

        return response != null
                ? ResponseEntity.ok(response)
                : ResponseEntity.noContent().build();
    }

    // =========================================
    // ADMIN: GET CONTACT DETAILS
    // =========================================

    @GetMapping("/admin/contact")
    public ResponseEntity<ContactDetailsDto> getAdminContactDetails() {

        ContactDetailsDto response =
                service.getAdminContactDetails();

        return response != null
                ? ResponseEntity.ok(response)
                : ResponseEntity.noContent().build();
    }

    // =========================================
    // ADMIN: CREATE / UPDATE CONTACT DETAILS
    // =========================================

    @PutMapping("/admin/contact")
    public ResponseEntity<ContactDetailsDto> saveContactDetails(
            @Valid @RequestBody ContactDetailsRequest request
    ) {

        ContactDetailsDto response =
                service.saveContactDetails(request);

        return ResponseEntity.ok(response);
    }
}
