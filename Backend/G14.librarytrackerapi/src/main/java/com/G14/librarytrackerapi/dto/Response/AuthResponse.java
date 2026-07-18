package com.G14.librarytrackerapi.dto.Response;

import com.G14.librarytrackerapi.entity.Role;

public record AuthResponse(
        String token,
        String email,
        String username, // Added to personalize the React UI (e.g., "Welcome, [Username]!")
        Role role     // Added so the frontend can check user permissions (e.g., ROLE_USER or ROLE_ADMIN)
) {}