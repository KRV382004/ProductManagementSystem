package com.productmanagement.backend.service;

import com.productmanagement.backend.dto.LoginRequest;
import com.productmanagement.backend.dto.RegisterRequest;

public interface AuthService {

    String register(RegisterRequest request);

    String login(LoginRequest request);
}