package com.cloudnotes.cloudnotes_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String email;
    private String username;
    private Long userId;  // ← NOUVEAU

    // Constructeur sans userId pour compatibilité
    public AuthResponse(String token, String email, String username) {
        this.token = token;
        this.email = email;
        this.username = username;
    }
}
