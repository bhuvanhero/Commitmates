package com.commitmates.backend.controller;

import com.commitmates.backend.dto.UserProfileDto;
import com.commitmates.backend.entity.User;
import com.commitmates.backend.repository.UserRepository;
import com.commitmates.backend.service.MatchingService;
import com.commitmates.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final MatchingService matchingService;
    private final UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<UserProfileDto> getProfile(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        UserProfileDto dto = new UserProfileDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setBio(user.getBio());
        dto.setCollege(user.getCollege());
        dto.setBranch(user.getBranch());
        dto.setGraduationYear(user.getGraduationYear());
        dto.setGithubLink(user.getGithubLink());
        dto.setExperienceLevel(user.getExperienceLevel());
        dto.setAvailabilityStatus(user.getAvailabilityStatus());
        dto.setSkills(user.getSkills().stream().map(s -> s.getName()).collect(Collectors.toSet()));
        
        return ResponseEntity.ok(dto);
    }
    
    @PutMapping("/profile")
    public ResponseEntity<UserProfileDto> updateProfile(@RequestBody UserProfileDto profileDto, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(userService.updateProfile(email, profileDto));
    }
    
    @GetMapping("/matches")
    public ResponseEntity<List<UserProfileDto>> getRecommendations(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Recalculate matches for demo purposes
        matchingService.calculateAndSaveMatches(user.getId());
        
        return ResponseEntity.ok(matchingService.getTopMatches(user.getId()));
    }
}
