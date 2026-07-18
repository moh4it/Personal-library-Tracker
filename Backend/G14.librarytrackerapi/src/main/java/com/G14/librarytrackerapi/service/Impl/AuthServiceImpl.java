package com.G14.librarytrackerapi.service.Impl;

import com.G14.librarytrackerapi.dto.Request.LoginRequest;
import com.G14.librarytrackerapi.dto.Request.RegisterRequest;
import com.G14.librarytrackerapi.dto.Response.AuthResponse;
import com.G14.librarytrackerapi.entity.User;
import com.G14.librarytrackerapi.entity.Role;
import com.G14.librarytrackerapi.repository.UserRepository;
import com.G14.librarytrackerapi.security.JwtService;
import com.G14.librarytrackerapi.service.AuthService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.findByEmail(request.email()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setUsername(request.username());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));

        if (request.role() != null) {
            user.setRole(request.role());
        } else {
            user.setRole(Role.USER); 
        }

        userRepository.save(user);

       
        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getEmail(), user.getUsername(), user.getRole());
    }

    @Override
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        
        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getEmail(), user.getUsername(), user.getRole());
    }
}