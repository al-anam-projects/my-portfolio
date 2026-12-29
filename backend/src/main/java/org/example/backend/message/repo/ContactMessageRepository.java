
package org.example.backend.message.repo;

import org.example.backend.message.entity.ContactMessage;
import org.example.backend.message.entity.MessageStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContactMessageRepository
        extends JpaRepository<ContactMessage, Long> {

    List<ContactMessage> findAllByOrderByCreatedAtDesc();

    long countByStatus(MessageStatus status);
}
