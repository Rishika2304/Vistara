package com.vistara.auth;

public record AuthResponse(
        String token,
        long expiresInSeconds,
        Long userId,
        String fullName,
        String email,
        String role) {
}