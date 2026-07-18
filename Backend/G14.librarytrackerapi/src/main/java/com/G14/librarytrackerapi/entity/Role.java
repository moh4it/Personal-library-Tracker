package com.G14.librarytrackerapi.entity;

import com.fasterxml.jackson.annotation.JsonCreator;

public enum Role {
    ADMIN,
    USER;

    @JsonCreator
    public static Role fromString(String value) {
        if (value == null || value.trim().isEmpty()) {
            return USER; // Default fallback or let DTO validation throw an error
        }
        
        // Clean prefix if it is passed from the React frontend or JWT claim
        String cleanedValue = value.toUpperCase().replace("ROLE_", "").trim();
        
        try {
            return Role.valueOf(cleanedValue);
        } catch (IllegalArgumentException e) {
            // Fallback default or custom exception that your Global Exception Handler captures
            throw new IllegalArgumentException("Invalid role provided: " + value + ". Accepted values are USER or ADMIN.");
        }
    }
}