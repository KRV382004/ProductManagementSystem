package com.productmanagement.backend.service.impl;

import org.springframework.stereotype.Service;

import com.productmanagement.backend.service.AuthService;

import org.springframework.beans.factory.annotation.Autowired;

import com.productmanagement.backend.entity.User;
import com.productmanagement.backend.repository.UserRepository;
import com.productmanagement.backend.security.JwtUtil;
import com.productmanagement.backend.dto.LoginRequest;
import com.productmanagement.backend.dto.RegisterRequest;

import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class AuthServiceImpl implements AuthService {
	
	@Autowired
	private UserRepository userRepository;

	@Autowired
	private JwtUtil jwtUtil;
	
	@Autowired
	private PasswordEncoder passwordEncoder;

	@Override
	public String register(RegisterRequest request) {

	    if (userRepository.findByEmail(request.getEmail()).isPresent()) {
	        return "Email already exists";
	    }

	    User user = new User();
	    user.setName(request.getName());
	    user.setEmail(request.getEmail());
	    user.setPassword(
	            passwordEncoder.encode(
	                    request.getPassword()));

	    userRepository.save(user);

	    return "User registered successfully";
	}

	@Override
	public String login(LoginRequest request) {

	    User user = userRepository.findByEmail(request.getEmail())
	            .orElse(null);

	    if (user == null) {
	        return "User not found";
	    }

	    if (!passwordEncoder.matches(
	            request.getPassword(),
	            user.getPassword())) {

	        return "Invalid password";
	    }

	    return jwtUtil.generateToken(user.getEmail());
	}
}