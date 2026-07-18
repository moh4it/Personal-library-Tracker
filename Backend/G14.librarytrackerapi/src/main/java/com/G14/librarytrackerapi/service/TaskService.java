package com.G14.librarytrackerapi.service;

import com.G14.librarytrackerapi.dto.Request.TaskRequest;
import com.G14.librarytrackerapi.dto.Response.TaskResponse;

import java.util.List;

public interface TaskService {

    // Fetch all tasks belonging specifically to the logged-in user
    List<TaskResponse> getTasksByUserId(Long userId);

    // Create a new task associated with the logged-in user (and optionally a book)
    TaskResponse createTask(TaskRequest request, Long userId);

    // Delete a task, verifying that it belongs to the logged-in user
    void deleteTask(Long taskId, Long userId);

    // Toggle the completion status of a task, verifying user ownership
    TaskResponse toggleTaskCompletion(Long taskId, Long userId);
}