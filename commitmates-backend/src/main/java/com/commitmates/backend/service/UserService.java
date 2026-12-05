package com.commitmates.backend.service;

import com.commitmates.backend.dto.UserProfileDto;
import com.commitmates.backend.entity.Skill;
import com.commitmates.backend.entity.User;
import com.commitmates.backend.repository.SkillRepository;
import com.commitmates.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final SkillRepository skillRepository;

    @Transactional
    public UserProfileDto updateProfile(String email, UserProfileDto profileDto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setBio(profileDto.getBio());
        user.setCollege(profileDto.getCollege());
        user.setBranch(profileDto.getBranch());
        user.setGraduationYear(profileDto.getGraduationYear());
        user.setGithubLink(profileDto.getGithubLink());
        user.setExperienceLevel(profileDto.getExperienceLevel());
        user.setAvailabilityStatus(profileDto.getAvailabilityStatus());

        Set<Skill> updatedSkills = new HashSet<>();
        if (profileDto.getSkills() != null) {
            for (String skillName : profileDto.getSkills()) {
                Skill skill = skillRepository.findByNameIgnoreCase(skillName)
                        .orElseGet(() -> skillRepository.save(Skill.builder().name(skillName.toUpperCase()).build()));
                updatedSkills.add(skill);
            }
        }
        user.setSkills(updatedSkills);

        User savedUser = userRepository.save(user);
        
        UserProfileDto dto = new UserProfileDto();
        dto.setId(savedUser.getId());
        dto.setName(savedUser.getName());
        dto.setEmail(savedUser.getEmail());
        dto.setBio(savedUser.getBio());
        dto.setCollege(savedUser.getCollege());
        dto.setBranch(savedUser.getBranch());
        dto.setGraduationYear(savedUser.getGraduationYear());
        dto.setGithubLink(savedUser.getGithubLink());
        dto.setExperienceLevel(savedUser.getExperienceLevel());
        dto.setAvailabilityStatus(savedUser.getAvailabilityStatus());
        dto.setSkills(savedUser.getSkills().stream().map(Skill::getName).collect(Collectors.toSet()));
        
        return dto;
    }
}
