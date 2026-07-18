package com.G14.librarytrackerapi.service.Impl;

import com.G14.librarytrackerapi.dto.Request.TaskRequest;
import com.G14.librarytrackerapi.dto.Response.TaskResponse;
import com.G14.librarytrackerapi.entity.Book;
import com.G14.librarytrackerapi.entity.Task;
import com.G14.librarytrackerapi.entity.User;
import com.G14.librarytrackerapi.exception.ResourceNotFoundException;
import com.G14.librarytrackerapi.repository.BookRepository;
import com.G14.librarytrackerapi.repository.TaskRepository;
import com.G14.librarytrackerapi.repository.UserRepository;
import com.G14.librarytrackerapi.service.TaskService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    public TaskServiceImpl(TaskRepository taskRepository, UserRepository userRepository, BookRepository bookRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskResponse> getTasksByUserId(Long userId) {
        return taskRepository.findByUserId(userId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional
    public TaskResponse createTask(TaskRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        Task task = new Task();
        task.setDescription(request.description());
        task.setDueDate(request.dueDate());
        task.setUser(user);
        
        task.setCompleted(request.completed() != null ? request.completed() : false);

        if (request.bookId() != null) {
            Book book = bookRepository.findById(request.bookId())
                    .orElseThrow(() -> new ResourceNotFoundException("Book not found with id: " + request.bookId()));
            task.setBook(book);
        }

        Task savedTask = taskRepository.save(task);
        return mapToResponse(savedTask);
    }

    @Override
    @Transactional
    public void deleteTask(Long taskId, Long userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + taskId));

        if (!task.getUser().getId().equals(userId)) {
            throw new RuntimeException("You do not have permission to delete this task");
        }

        taskRepository.delete(task);
    }

    @Override
    @Transactional
    public TaskResponse toggleTaskCompletion(Long taskId, Long userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + taskId));

        if (!task.getUser().getId().equals(userId)) {
            throw new RuntimeException("You do not have permission to modify this task");
        }

        task.setCompleted(!task.isCompleted());
        Task updatedTask = taskRepository.save(task);

        return mapToResponse(updatedTask);
    }

    private TaskResponse mapToResponse(Task task) {
        Long bookId = null;
        String bookTitle = null;

        if (task.getBook() != null) {
            bookId = task.getBook().getId();
            bookTitle = task.getBook().getTitle();
        }

        return new TaskResponse(
                task.getId(),
                task.getDescription(),
                task.getDueDate(),
                task.isCompleted(), 
                bookId,
                bookTitle 
        );
    }
}