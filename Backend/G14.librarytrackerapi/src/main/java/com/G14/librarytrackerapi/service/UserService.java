package com.G14.librarytrackerapi.service;


import com.G14.librarytrackerapi.entity.User;

import java.util.Optional;

public interface UserService {
    Optional<User> findByEmail(String email);
    User saveUser(User user);
}