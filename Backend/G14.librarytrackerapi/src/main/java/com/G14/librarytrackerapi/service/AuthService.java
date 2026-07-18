package com.G14.librarytrackerapi.service;

import com.G14.librarytrackerapi.dto.Request.LoginRequest;
import com.G14.librarytrackerapi.dto.Request.RegisterRequest;
import com.G14.librarytrackerapi.dto.Response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
