package com.G14.librarytrackerapi.repository;

import com.G14.librarytrackerapi.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository 
public interface BookRepository extends JpaRepository<Book, Long> {

    // Optimized with JOIN FETCH to load the book data in a single database roundtrip
    @Query("SELECT b FROM Book b JOIN FETCH b.user WHERE b.user.id = :userId")
    List<Book> findByUserId(@Param("userId") Long userId);

    @Query("SELECT b FROM Book b JOIN FETCH b.user WHERE b.user.id = :userId AND b.status = :status")
    List<Book> findByUserIdAndStatus(@Param("userId") Long userId, @Param("status") String status);
}