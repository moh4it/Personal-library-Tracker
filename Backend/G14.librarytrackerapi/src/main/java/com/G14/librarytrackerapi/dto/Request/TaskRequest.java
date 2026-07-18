package com.G14.librarytrackerapi.dto.Request;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

public record TaskRequest(
        @NotBlank(message = "Task description is required")
        String description,

        @FutureOrPresent(message = "Due date must be today or in the future")
        LocalDate dueDate,

        Long bookId,

        Boolean completed
) {}