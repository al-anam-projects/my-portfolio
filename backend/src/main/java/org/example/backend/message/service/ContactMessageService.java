
package org.example.backend.message.service;


import org.example.backend.message.dto.ContactMessageDto;
import org.example.backend.message.dto.ContactMessageRequest;
import org.example.backend.message.entity.ContactMessage;
import org.example.backend.message.entity.MessageStatus;
import org.example.backend.message.repo.ContactMessageRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ContactMessageService {

    private final ContactMessageRepository repository;

    public ContactMessageService(ContactMessageRepository repository) {
        this.repository = repository;
    }

    // =========================================
    // PUBLIC: SUBMIT MESSAGE
    // =========================================

    @Transactional
    public ContactMessageDto submitMessage(
            ContactMessageRequest request
    ) {

        ContactMessage message = new ContactMessage();

        message.setName(clean(request.getName()));
        message.setEmail(clean(request.getEmail()).toLowerCase());
        message.setSubject(clean(request.getSubject()));
        message.setMessage(clean(request.getMessage()));
        message.setStatus(MessageStatus.UNREAD);

        ContactMessage saved = repository.save(message);

        return mapToDto(saved);
    }

    // =========================================
    // ADMIN: GET ALL MESSAGES
    // =========================================

    @Transactional(readOnly = true)
    public List<ContactMessageDto> getAllMessages() {

        return repository
                .findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToDto)
                .toList();
    }

    // =========================================
    // ADMIN: GET MESSAGE BY ID
    // =========================================

    @Transactional(readOnly = true)
    public ContactMessageDto getMessageById(Long id) {

        ContactMessage message = findMessage(id);

        return mapToDto(message);
    }

    // =========================================
    // ADMIN: MARK AS READ
    // =========================================

    @Transactional
    public ContactMessageDto markAsRead(Long id) {

        ContactMessage message = findMessage(id);

        message.setStatus(MessageStatus.READ);

        return mapToDto(repository.save(message));
    }

    // =========================================
    // ADMIN: MARK AS UNREAD
    // =========================================

    @Transactional
    public ContactMessageDto markAsUnread(Long id) {

        ContactMessage message = findMessage(id);

        message.setStatus(MessageStatus.UNREAD);

        return mapToDto(repository.save(message));
    }

    // =========================================
    // ADMIN: DELETE MESSAGE
    // =========================================

    @Transactional
    public void deleteMessage(Long id) {

        ContactMessage message = findMessage(id);

        repository.delete(message);
    }

    // =========================================
    // ADMIN: MESSAGE COUNTS
    // =========================================

    @Transactional(readOnly = true)
    public long getUnreadCount() {

        return repository.countByStatus(MessageStatus.UNREAD);
    }

    // =========================================
    // FIND MESSAGE
    // =========================================

    private ContactMessage findMessage(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Contact message not found"
                        )
                );
    }

    // =========================================
    // MAP ENTITY TO DTO
    // =========================================

    private ContactMessageDto mapToDto(ContactMessage message) {

        ContactMessageDto dto = new ContactMessageDto();

        dto.setId(message.getId());
        dto.setName(message.getName());
        dto.setEmail(message.getEmail());
        dto.setSubject(message.getSubject());
        dto.setMessage(message.getMessage());
        dto.setStatus(message.getStatus());
        dto.setCreatedAt(message.getCreatedAt());

        return dto;
    }

    // =========================================
    // CLEAN INPUT
    // =========================================

    private String clean(String value) {

        return value == null ? "" : value.trim();
    }
}
