package com.G14.librarytrackerapi.dto.Response;

import java.time.LocalDate;

public record TaskResponse(
        Long id,
        String description,
        LocalDate dueDate,
        Boolean completed,
        Long bookId,
        String bookTitle
) {}