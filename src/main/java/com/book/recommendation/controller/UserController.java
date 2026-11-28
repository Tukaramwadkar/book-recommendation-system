package com.book.recommendation.controller;

import jakarta.validation.Valid;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.book.recommendation.dto.LoginRequest;
import com.book.recommendation.dto.RegisterRequest;
import com.book.recommendation.entity.User;
import com.book.recommendation.service.UserService;
import com.book.recommendation.service.JwtService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    public UserController(
            UserService userService,
            JwtService jwtService) {

        this.userService = userService;
        this.jwtService = jwtService;
    }

    // User Registration
    @PostMapping("/register")
    public ResponseEntity<String> registerUser(
            @Valid @RequestBody RegisterRequest request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        userService.registerUser(user);

        return ResponseEntity.ok(
                "User registered successfully!"
        );
    }

    // User Login with JWT and Role
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(
            @Valid @RequestBody LoginRequest loginRequest) {

        String email = loginRequest.getEmail();
        String password = loginRequest.getPassword();

        boolean isValid = userService.loginUser(email, password);

        if (isValid) {

            String token = jwtService.generateToken(email);

            User user = userService.getUserByEmail(email)
                    .orElseThrow(() ->
                            new RuntimeException("User not found"));

            return ResponseEntity.ok(
                    Map.of(
                            "message", "Login successful!",
                            "token", token,
                            "tokenType", "Bearer",
                            "role", user.getRole()
                    )
            );
        }

        return ResponseEntity.status(401)
                .body("Invalid email or password!");
    }

    // Get All Users - Admin Only
    @GetMapping("/all")
    public ResponseEntity<?> getAllUsers() {

        return ResponseEntity.ok(
                userService.getAllUsers()
        );
    }
}