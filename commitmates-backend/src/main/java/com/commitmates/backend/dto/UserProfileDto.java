package com.commitmates.backend.dto;

import lombok.Data;
import java.util.Set;

@Data
public class UserProfileDto {
    private Long id;
    private String name;
    private String email;
    private String college;
    private String branch;
    private Integer graduationYear;
    private String bio;
    private String githubLink;
    private String availabilityStatus;
    private String experienceLevel;
    private Set<String> skills;
}
