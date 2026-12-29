
package org.example.backend.Education.repo;

import org.example.backend.Education.entity.Qualification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QualificationRepository
        extends JpaRepository<Qualification, Long> {

    // Public: active qualifications by type
    // EDUCATION or CERTIFICATION
    List<Qualification>
    findByTypeAndActiveTrueOrderByDisplayOrderAscIdAsc(String type);

    // Admin: all qualifications by type, including inactive
    List<Qualification>
    findByTypeOrderByDisplayOrderAscIdAsc(String type);

    // Admin: all qualifications
    List<Qualification>
    findAllByOrderByDisplayOrderAscIdAsc();
}
