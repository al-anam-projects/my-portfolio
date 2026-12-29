
package org.example.backend.Experience.repo;

import org.example.backend.Experience.entity.Experience;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExperienceRepository
        extends JpaRepository<Experience, Long> {

    // Public: Fetch only active experiences
    // Ordered by display order and ID
    List<Experience> findByActiveTrueOrderByDisplayOrderAscIdAsc();

    // Admin: Fetch all experiences including inactive records
    // Ordered by display order and ID
    List<Experience> findAllByOrderByDisplayOrderAscIdAsc();
}
