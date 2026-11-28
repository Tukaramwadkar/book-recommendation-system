
package com.book.recommendation.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.book.recommendation.entity.User;
import com.book.recommendation.repository.UserRepository;
import com.book.recommendation.exception.DuplicateEmailException;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register User
    public User registerUser(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new DuplicateEmailException(
                    "Email already registered!"
            );
        }

        // Always assign USER role
        user.setRole("USER");

        // Encrypt password before saving
        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        return userRepository.save(user);
    }

    // User Login
    public boolean loginUser(String email, String password) {

        Optional<User> userOptional =
                userRepository.findByEmail(email);

        if (userOptional.isPresent()) {

            User user = userOptional.get();

            return passwordEncoder.matches(
                    password,
                    user.getPassword()
            );
        }

        return false;
    }

    // Find User by Email
    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    // Check Email Exists
    public boolean emailExists(String email) {
        return userRepository.existsByEmail(email);
    }

    // Get All Registered Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}
