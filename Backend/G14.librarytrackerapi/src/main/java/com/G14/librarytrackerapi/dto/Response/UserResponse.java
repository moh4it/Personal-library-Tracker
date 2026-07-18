package com.G14.librarytrackerapi.dto.Response;


public record UserResponse(
        Long id,
        String username, 
        String email,
        String role
) {}