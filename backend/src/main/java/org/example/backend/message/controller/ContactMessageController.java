
package org.example.backend.message.controller;

import jakarta.validation.Valid;


import org.example.backend.message.dto.ContactMessageDto;
import org.example.backend.message.dto.ContactMessageRequest;
import org.example.backend.message.service.ContactMessageService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/zaheer-portfolio")
@CrossOrigin(
        origins = {
                "http://localhost:5173",
                "http://127.0.0.1:5173"
        }
)
public class ContactMessageController {

    private final ContactMessageService service;

    public ContactMessageController(
            ContactMessageService service
    ) {
        this.service = service;
    }

    // =========================================
    // PUBLIC: SUBMIT CONTACT MESSAGE
    // POST /messages
    // =========================================

    @PostMapping("/messages")
    public ResponseEntity<ContactMessageDto> submitMessage(
            @Valid @RequestBody ContactMessageRequest request
    ) {

        ContactMessageDto response =
                service.submitMessage(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // =========================================
    // ADMIN: GET ALL MESSAGES
    // GET /admin/messages
    // =========================================

    @GetMapping("/admin/messages")
    public ResponseEntity<List<ContactMessageDto>> getAllMessages() {

        return ResponseEntity.ok(
                service.getAllMessages()
        );
    }

    // =========================================
    // ADMIN: GET MESSAGE BY ID
    // GET /admin/messages/{id}
    // =========================================

    @GetMapping("/admin/messages/{id}")
    public ResponseEntity<ContactMessageDto> getMessageById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                service.getMessageById(id)
        );
    }

    // =========================================
    // ADMIN: MARK AS READ
    // PATCH /admin/messages/{id}/read
    // =========================================

    @PatchMapping("/admin/messages/{id}/read")
    public ResponseEntity<ContactMessageDto> markAsRead(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                service.markAsRead(id)
        );
    }

    // =========================================
    // ADMIN: MARK AS UNREAD
    // PATCH /admin/messages/{id}/unread
    // =========================================

    @PatchMapping("/admin/messages/{id}/unread")
    public ResponseEntity<ContactMessageDto> markAsUnread(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                service.markAsUnread(id)
        );
    }

    // =========================================
    // ADMIN: DELETE MESSAGE
    // DELETE /admin/messages/{id}
    // =========================================

    @DeleteMapping("/admin/messages/{id}")
    public ResponseEntity<Map<String, String>> deleteMessage(
            @PathVariable Long id
    ) {

        service.deleteMessage(id);

        return ResponseEntity.ok(
                Map.of("message", "Contact message deleted successfully")
        );
    }

    // =========================================
    // ADMIN: GET UNREAD COUNT
    // GET /admin/messages/unread-count
    // =========================================

    @GetMapping("/admin/messages/unread-count")
    public ResponseEntity<Map<String, Long>> getUnreadCount() {

        return ResponseEntity.ok(
                Map.of("unreadCount", service.getUnreadCount())
        );
    }
}
