package com.G14.librarytrackerapi.service;

import com.G14.librarytrackerapi.dto.Request.BookRequest;
import com.G14.librarytrackerapi.dto.Response.BookResponse;

import java.util.List;

public interface BookService {

    List<BookResponse> findAllBooksByUserId(Long userId);

    BookResponse saveBook(BookRequest request, Long userId);

    BookResponse updateBook(Long bookId, BookRequest request, Long userId);

    void deleteBook(Long bookId, Long userId);
}