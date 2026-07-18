package com.G14.librarytrackerapi.controller;

import com.G14.librarytrackerapi.dto.Request.BookRequest;
import com.G14.librarytrackerapi.dto.Response.BookResponse;
import com.G14.librarytrackerapi.entity.Book;
import com.G14.librarytrackerapi.entity.User;
import com.G14.librarytrackerapi.service.BookService;
import com.G14.librarytrackerapi.repository.UserRepository;
import com.G14.librarytrackerapi.repository.BookRepository;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    public BookController(BookService bookService, UserRepository userRepository, BookRepository bookRepository) {
        this.bookService = bookService;
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
    }

   
    @GetMapping
    public ResponseEntity<List<BookResponse>> getAllBooks(Principal principal) {
        User user = getAuthenticatedUser(principal);
        List<BookResponse> books = bookService.findAllBooksByUserId(user.getId());
        return ResponseEntity.ok(books);
    }

   
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BookResponse> createBook(
            @ModelAttribute BookRequest request,
            Principal principal) {
        User user = getAuthenticatedUser(principal);
        BookResponse response = bookService.saveBook(request, user.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

  @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> getBookPdf(@PathVariable Long id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found with ID: " + id));

        if (book.getPdfData() == null) {
            throw new RuntimeException("This book does not have an uploaded PDF file.");
        }

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + book.getPdfFileName() + "\"")
                .body(book.getPdfData());
    }

    
   

    @PutMapping("/{id}/complete")
    public ResponseEntity<BookResponse> completeAndRateBook(
            @PathVariable Long id,
            @RequestParam("rating") int rating,
            Principal principal) {

        User user = getAuthenticatedUser(principal);
        
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found with ID: " + id));
        
        BookRequest updatedRequest = new BookRequest(
                book.getTitle(),
                book.getAuthor(),
                rating,
                "COMPLETED",
                book.getPersonalNotes()
        );

        BookResponse response = bookService.updateBook(id, updatedRequest, user.getId());
        
        return ResponseEntity.ok(response);
    }

   
    private User getAuthenticatedUser(Principal principal) {
        if (principal == null) {
            throw new RuntimeException("User is not authenticated");
        }
        return userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("Logged in user not found"));
    }
}
