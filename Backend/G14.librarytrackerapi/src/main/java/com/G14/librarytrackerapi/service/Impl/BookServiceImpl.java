package com.G14.librarytrackerapi.service.Impl;

import com.G14.librarytrackerapi.dto.Request.BookRequest;
import com.G14.librarytrackerapi.dto.Response.BookResponse;
import com.G14.librarytrackerapi.entity.Book;
import com.G14.librarytrackerapi.entity.User;
import com.G14.librarytrackerapi.repository.BookRepository;
import com.G14.librarytrackerapi.repository.UserRepository;
import com.G14.librarytrackerapi.service.BookService;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BookServiceImpl implements BookService {

    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public BookServiceImpl(BookRepository bookRepository, UserRepository userRepository) {
        this.bookRepository = bookRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookResponse> findAllBooksByUserId(Long userId) {
        // Keeps the service signature clean while granting full system visibility to Admins
        boolean isAdmin = SecurityContextHolder.getContext().getAuthentication().getAuthorities()
                .stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        List<Book> books = isAdmin ? bookRepository.findAll() : bookRepository.findByUserId(userId);

        return books.stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional
    public BookResponse saveBook(BookRequest req, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        Book book = new Book();
        book.setTitle(req.title());
        book.setAuthor(req.author());
        book.setStatus(req.status());
        book.setRating(req.rating());
        book.setPersonalNotes(req.personalNotes());
        book.setUser(user);

        Book saved = bookRepository.save(book);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public BookResponse updateBook(Long bookId, BookRequest req, Long userId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found with id: " + bookId));

        if (!book.getUser().getId().equals(userId)) {
            throw new RuntimeException("You do not have permission to update this book");
        }

        book.setTitle(req.title());
        book.setAuthor(req.author());
        book.setStatus(req.status());
        book.setRating(req.rating());
        book.setPersonalNotes(req.personalNotes());

        Book updated = bookRepository.save(book);
        return mapToResponse(updated);
    }

    @Override
    @Transactional
    public void deleteBook(Long bookId, Long userId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found with id: " + bookId));

        if (!book.getUser().getId().equals(userId)) {
            throw new RuntimeException("You do not have permission to delete this book");
        }
        bookRepository.delete(book);
    }

    private BookResponse mapToResponse(Book book) {
        return new BookResponse(
                book.getId(),
                book.getTitle(),
                book.getAuthor(),
                book.getStatus(),
                book.getRating(),
                book.getPersonalNotes(),
                book.getPdfFileName(),
                book.getCoverImageUrl() // maps asset variables neatly to our enhanced record DTO
        );
    }
}