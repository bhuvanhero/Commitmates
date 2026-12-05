package com.commitmates.backend.dto;

import lombok.Data;
import java.util.Set;

@Data
public class ProjectDto {
    private Long id;
    private String title;
    private String description;
    private String domain;
    private Integer requiredTeamSize;
    private Integer currentTeamSize;
    private String status;
    private Long creatorId;
    private String creatorName;
    private Set<String> requiredSkills;
}
