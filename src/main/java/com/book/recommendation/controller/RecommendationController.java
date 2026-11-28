
package com.book.recommendation.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.book.recommendation.entity.Book;
import com.book.recommendation.entity.User;
import com.book.recommendation.service.UserService;
import com.book.recommendation.service.RecommendationService;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;
    private final UserService userService;

    public RecommendationController(
            RecommendationService recommendationService,
            UserService userService) {

        this.recommendationService = recommendationService;
        this.userService = userService;
    }

    // Get recommendations for logged-in user
    @GetMapping("/me")
    public List<Book> getMyRecommendations(
            Authentication authentication) {

        User user = userService
                .getUserByEmail(authentication.getName())
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        return recommendationService
                .getRecommendations(user.getUserId());
    }
}
