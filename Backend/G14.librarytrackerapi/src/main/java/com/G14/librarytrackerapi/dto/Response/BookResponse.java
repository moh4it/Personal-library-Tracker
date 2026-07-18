package com.G14.librarytrackerapi.dto.Response;

public record BookResponse(
        Long id,
        String title,
        String author,
        String status,
        Integer rating,
        String personalNotes,
        String pdfFileName,
        String coverImageUrl
) {}