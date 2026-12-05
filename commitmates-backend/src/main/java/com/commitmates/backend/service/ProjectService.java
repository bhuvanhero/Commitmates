package com.commitmates.backend.service;

import com.commitmates.backend.dto.ProjectDto;
import com.commitmates.backend.entity.Project;
import com.commitmates.backend.entity.Skill;
import com.commitmates.backend.entity.User;
import com.commitmates.backend.repository.ProjectRepository;
import com.commitmates.backend.repository.SkillRepository;
import com.commitmates.backend.repository.TeamRequestRepository;
import com.commitmates.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import com.commitmates.backend.dto.UserProfileDto;
import com.commitmates.backend.entity.TeamRequest;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final SkillRepository skillRepository;
    private final TeamRequestRepository teamRequestRepository;

    public ProjectDto createProject(ProjectDto projectDto, String userEmail) {
        User creator = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Project project = new Project();
        project.setTitle(projectDto.getTitle());
        project.setDescription(projectDto.getDescription());
        project.setDomain(projectDto.getDomain());
        project.setRequiredTeamSize(projectDto.getRequiredTeamSize());
        project.setStatus("OPEN");
        project.setCreator(creator);

        Set<Skill> reqSkills = new HashSet<>();
        if(projectDto.getRequiredSkills() != null) {
            for(String skillName : projectDto.getRequiredSkills()) {
                Skill skill = skillRepository.findByNameIgnoreCase(skillName)
                    .orElseGet(() -> skillRepository.save(Skill.builder().name(skillName.toUpperCase()).build()));
                reqSkills.add(skill);
            }
        }
        project.setRequiredSkills(reqSkills);

        Project savedProject = projectRepository.save(project);
        return mapToDto(savedProject);
    }

    public List<ProjectDto> getAllProjects() {
        return projectRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private ProjectDto mapToDto(Project project) {
        ProjectDto dto = new ProjectDto();
        dto.setId(project.getId());
        dto.setTitle(project.getTitle());
        dto.setDescription(project.getDescription());
        dto.setDomain(project.getDomain());
        dto.setRequiredTeamSize(project.getRequiredTeamSize());
        long acceptedCount = teamRequestRepository.countByProjectIdAndStatus(project.getId(), "ACCEPTED");
        dto.setCurrentTeamSize((int) acceptedCount);
        dto.setStatus(project.getStatus());
        dto.setCreatorId(project.getCreator().getId());
        dto.setCreatorName(project.getCreator().getName());
        dto.setRequiredSkills(project.getRequiredSkills().stream().map(Skill::getName).collect(Collectors.toSet()));
        return dto;
    }

    public List<UserProfileDto> getTeamMembers(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
                
        List<UserProfileDto> team = new ArrayList<>();
        
        // Add creator
        team.add(mapToUserProfileDto(project.getCreator()));
        
        // Add accepted members
        List<TeamRequest> requests = teamRequestRepository.findByProjectId(projectId);
        for(TeamRequest req : requests) {
            if(req.getStatus().equals("ACCEPTED")) {
                team.add(mapToUserProfileDto(req.getSender()));
            }
        }
        return team;
    }
    
    private UserProfileDto mapToUserProfileDto(User user) {
        UserProfileDto dto = new UserProfileDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setBio(user.getBio());
        dto.setGithubLink(user.getGithubLink());
        dto.setExperienceLevel(user.getExperienceLevel());
        dto.setSkills(user.getSkills().stream().map(Skill::getName).collect(Collectors.toSet()));
        return dto;
    }
}
