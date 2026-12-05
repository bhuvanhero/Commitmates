package com.commitmates.backend.controller;

import com.commitmates.backend.dto.ProjectDto;
import com.commitmates.backend.dto.UserProfileDto;
import com.commitmates.backend.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping
    public ResponseEntity<ProjectDto> createProject(@RequestBody ProjectDto projectDto, Authentication authentication) {
        String email = authentication.getName();
        ProjectDto created = projectService.createProject(projectDto, email);
        return ResponseEntity.ok(created);
    }

    @GetMapping
    public ResponseEntity<List<ProjectDto>> getAllProjects() {
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    @GetMapping("/{id}/team")
    public ResponseEntity<List<UserProfileDto>> getTeamMembers(@PathVariable Long id) {
        return ResponseEntity.ok(projectService.getTeamMembers(id));
    }
}
