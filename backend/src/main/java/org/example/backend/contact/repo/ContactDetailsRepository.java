
package org.example.backend.contact.repo;

import org.example.backend.contact.entity.ContactDetails;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ContactDetailsRepository
        extends JpaRepository<ContactDetails, Long> {

    Optional<ContactDetails> findFirstByOrderByIdAsc();
}
