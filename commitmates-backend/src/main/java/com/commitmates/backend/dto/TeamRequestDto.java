package com.commitmates.backend.dto;

import lombok.Data;

@Data
public class TeamRequestDto {
    private Long id;
    private Long projectId;
    private String projectTitle;
    private Long senderId;
    private String senderName;
    private Long receiverId;
    private String receiverName;
    private String status; // PENDING, ACCEPTED, REJECTED
    private String message;
}
