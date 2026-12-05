package com.commitmates.backend.service;

import com.commitmates.backend.dto.TeamRequestDto;
import com.commitmates.backend.entity.Project;
import com.commitmates.backend.entity.TeamRequest;
import com.commitmates.backend.entity.User;
import com.commitmates.backend.repository.ProjectRepository;
import com.commitmates.backend.repository.TeamRequestRepository;
import com.commitmates.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeamRequestService {

    private final TeamRequestRepository requestRepository;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public TeamRequestDto sendRequest(Long projectId, String senderEmail, String message) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
                
        if (project.getCreator().getId().equals(sender.getId())) {
            throw new RuntimeException("Cannot request to join your own project");
        }

        TeamRequest request = new TeamRequest();
        request.setProject(project);
        request.setSender(sender);
        request.setReceiver(project.getCreator());
        request.setStatus("PENDING");
        request.setMessage(message);

        TeamRequest saved = requestRepository.save(request);
        return mapToDto(saved);
    }

    public List<TeamRequestDto> getIncomingRequests(String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        return requestRepository.findByReceiverId(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public List<TeamRequestDto> getOutgoingRequests(String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        return requestRepository.findBySenderId(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public TeamRequestDto updateStatus(Long requestId, String status, String userEmail) {
        TeamRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));
                
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        
        if (!request.getReceiver().getId().equals(user.getId())) {
            throw new RuntimeException("Not authorized to update this request");
        }
        
        request.setStatus(status);
        return mapToDto(requestRepository.save(request));
    }

    private TeamRequestDto mapToDto(TeamRequest request) {
        TeamRequestDto dto = new TeamRequestDto();
        dto.setId(request.getId());
        dto.setProjectId(request.getProject().getId());
        dto.setProjectTitle(request.getProject().getTitle());
        dto.setSenderId(request.getSender().getId());
        dto.setSenderName(request.getSender().getName());
        dto.setReceiverId(request.getReceiver().getId());
        dto.setReceiverName(request.getReceiver().getName());
        dto.setStatus(request.getStatus());
        dto.setMessage(request.getMessage());
        return dto;
    }
}
