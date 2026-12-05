package com.commitmates.backend.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String name; // for registration
    private String email;
    private String password;
}
