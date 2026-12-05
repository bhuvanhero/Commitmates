package com.commitmates.backend.repository;

import com.commitmates.backend.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByStatus(String status);
    List<Project> findByCreatorId(Long creatorId);
    List<Project> findByDomainContainingIgnoreCase(String domain);
}
