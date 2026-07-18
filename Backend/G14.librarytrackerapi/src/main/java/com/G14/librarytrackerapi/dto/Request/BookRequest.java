package com.G14.librarytrackerapi.dto.Request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record BookRequest(
        @NotBlank(message = "Title is required")
        String title,

        @NotBlank(message = "Author is required")
        String author,

        @Min(value = 1, message = "Rating must be at least 1")
        @Max(value = 5, message = "Rating cannot be more than 5")
        Integer rating,

        @Pattern(regexp = "^(WANT_TO_READ|READING|COMPLETED)$", 
                 message = "Status must be WANT_TO_READ, READING, or COMPLETED")
        String status,

        String personalNotes
) {}