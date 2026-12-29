package org.example.backend.projects.repo;

import org.example.backend.projects.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    // Fetch only active projects for the public portfolio.
    List<Project> findByActiveTrueOrderByDisplayOrderAscIdAsc();

    // Fetch all projects for the admin dashboard.
    List<Project> findAllByOrderByDisplayOrderAscIdAsc();
}