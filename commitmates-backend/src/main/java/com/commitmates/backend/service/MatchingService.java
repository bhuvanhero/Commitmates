package com.commitmates.backend.service;

import com.commitmates.backend.dto.UserProfileDto;
import com.commitmates.backend.entity.MatchScore;
import com.commitmates.backend.entity.Skill;
import com.commitmates.backend.entity.User;
import com.commitmates.backend.repository.MatchScoreRepository;
import com.commitmates.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MatchingService {

    private final UserRepository userRepository;
    private final MatchScoreRepository matchScoreRepository;

    public void calculateAndSaveMatches(Long userId) {
        User currentUser = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<User> allUsers = userRepository.findAll();

        for (User otherUser : allUsers) {
            if (otherUser.getId().equals(currentUser.getId())) continue;

            double score = calculateCompatibility(currentUser, otherUser);

            MatchScore matchScore = matchScoreRepository.findByUser1IdAndUser2Id(currentUser.getId(), otherUser.getId())
                    .orElse(new MatchScore());
            
            matchScore.setUser1(currentUser);
            matchScore.setUser2(otherUser);
            matchScore.setCompatibilityPercentage(score);

            matchScoreRepository.save(matchScore);
            
            // Save the reverse as well
            MatchScore reverseMatch = matchScoreRepository.findByUser1IdAndUser2Id(otherUser.getId(), currentUser.getId())
                    .orElse(new MatchScore());
            reverseMatch.setUser1(otherUser);
            reverseMatch.setUser2(currentUser);
            reverseMatch.setCompatibilityPercentage(score);
            matchScoreRepository.save(reverseMatch);
        }
    }

    private double calculateCompatibility(User u1, User u2) {
        double score = 0.0;
        
        // 1. Skill overlap (Weight: 50%)
        Set<Skill> skills1 = u1.getSkills();
        Set<Skill> skills2 = u2.getSkills();
        
        if (!skills1.isEmpty() && !skills2.isEmpty()) {
            long commonSkills = skills1.stream().filter(skills2::contains).count();
            double skillScore = (double) commonSkills / Math.max(skills1.size(), skills2.size());
            score += skillScore * 50.0;
        }

        // 2. Experience Level matching (Weight: 30%)
        // Complementary or similar experience levels
        if (u1.getExperienceLevel() != null && u2.getExperienceLevel() != null) {
            if (u1.getExperienceLevel().equals(u2.getExperienceLevel())) {
                score += 30.0; // Same level, good for learning together
            } else if ((u1.getExperienceLevel().equals("BEGINNER") && u2.getExperienceLevel().equals("ADVANCED")) || 
                       (u1.getExperienceLevel().equals("ADVANCED") && u2.getExperienceLevel().equals("BEGINNER"))) {
                score += 20.0; // Mentorship dynamic
            } else {
                score += 15.0; // Intermediate mix
            }
        }

        // 3. Availability Status (Weight: 20%)
        if (u1.getAvailabilityStatus() != null && u1.getAvailabilityStatus().equals("AVAILABLE") &&
            u2.getAvailabilityStatus() != null && u2.getAvailabilityStatus().equals("AVAILABLE")) {
            score += 20.0;
        }

        return Math.min(score, 100.0);
    }

    public List<UserProfileDto> getTopMatches(Long userId) {
        List<MatchScore> scores = matchScoreRepository.findByUser1IdOrderByCompatibilityPercentageDesc(userId);
        List<UserProfileDto> recommendations = new ArrayList<>();
        
        for (MatchScore score : scores) {
            if(score.getCompatibilityPercentage() > 30.0) { // arbitrary threshold
                User u = score.getUser2();
                UserProfileDto dto = new UserProfileDto();
                dto.setId(u.getId());
                dto.setName(u.getName());
                dto.setEmail(u.getEmail());
                dto.setBio(u.getBio());
                dto.setExperienceLevel(u.getExperienceLevel());
                dto.setAvailabilityStatus(u.getAvailabilityStatus());
                dto.setSkills(u.getSkills().stream().map(Skill::getName).collect(Collectors.toSet()));
                recommendations.add(dto);
            }
            if(recommendations.size() >= 10) break; // Top 10
        }
        
        return recommendations;
    }
}
