
package org.example.backend.skills.repo;

import org.example.backend.skills.entity.Skills;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SkillsRepository extends JpaRepository<Skills, Long> {

    Optional<Skills> findFirstByOrderByIdAsc();
}
