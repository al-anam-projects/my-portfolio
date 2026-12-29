
package org.example.backend.projects.repo;

import org.example.backend.projects.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    // =========================================
    // PUBLIC PORTFOLIO
    // Fetch only active projects.
    // =========================================

    List<Project> findByActiveTrueOrderByDisplayOrderAscIdAsc();

    // =========================================
    // ADMIN DASHBOARD
    // Fetch all projects, including inactive.
    // =========================================

    List<Project> findAllByOrderByDisplayOrderAscIdAsc();

}
