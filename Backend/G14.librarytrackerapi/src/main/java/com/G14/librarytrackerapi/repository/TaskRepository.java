package com.G14.librarytrackerapi.repository;

import com.G14.librarytrackerapi.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    // Optimized with LEFT JOIN FETCH so tasks without an associated book are still fetched safely
    @Query("SELECT t FROM Task t LEFT JOIN FETCH t.book LEFT JOIN FETCH t.user WHERE t.user.id = :userId")
    List<Task> findByUserId(@Param("userId") Long userId);

    @Query("SELECT t FROM Task t LEFT JOIN FETCH t.book LEFT JOIN FETCH t.user WHERE t.user.id = :userId AND t.completed = false")
    List<Task> findByUserIdAndCompletedFalse(@Param("userId") Long userId);

    @Query("SELECT t FROM Task t LEFT JOIN FETCH t.book LEFT JOIN FETCH t.user WHERE t.book.id = :bookId")
    List<Task> findByBookId(@Param("bookId") Long bookId);
}