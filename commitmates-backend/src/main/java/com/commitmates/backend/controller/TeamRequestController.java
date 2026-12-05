package com.commitmates.backend.controller;

import com.commitmates.backend.dto.TeamRequestDto;
import com.commitmates.backend.service.TeamRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
public class TeamRequestController {

    private final TeamRequestService requestService;

    @PostMapping("/project/{projectId}")
    public ResponseEntity<TeamRequestDto> sendRequest(@PathVariable Long projectId, @RequestBody(required = false) Map<String, String> body, Authentication auth) {
        String message = body != null ? body.get("message") : "";
        return ResponseEntity.ok(requestService.sendRequest(projectId, auth.getName(), message));
    }

    @GetMapping("/incoming")
    public ResponseEntity<List<TeamRequestDto>> getIncoming(Authentication auth) {
        return ResponseEntity.ok(requestService.getIncomingRequests(auth.getName()));
    }

    @GetMapping("/outgoing")
    public ResponseEntity<List<TeamRequestDto>> getOutgoing(Authentication auth) {
        return ResponseEntity.ok(requestService.getOutgoingRequests(auth.getName()));
    }

    @PutMapping("/{requestId}/status")
    public ResponseEntity<TeamRequestDto> updateStatus(@PathVariable Long requestId, @RequestBody Map<String, String> body, Authentication auth) {
        String status = body.get("status");
        return ResponseEntity.ok(requestService.updateStatus(requestId, status, auth.getName()));
    }
}
