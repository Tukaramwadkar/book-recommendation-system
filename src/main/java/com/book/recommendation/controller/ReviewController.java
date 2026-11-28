package com.book.recommendation.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.book.recommendation.entity.Review;
import com.book.recommendation.entity.User;
import com.book.recommendation.service.BookService;
import com.book.recommendation.service.ReviewService;
import com.book.recommendation.service.UserService;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;
    private final UserService userService;
    private final BookService bookService;

    public ReviewController(
            ReviewService reviewService,
            UserService userService,
            BookService bookService) {

        this.reviewService = reviewService;
        this.userService = userService;
        this.bookService = bookService;
    }

    // Add Review
    @PostMapping
    public ResponseEntity<?> addReview(
            @Valid @RequestBody Review review,
            Authentication authentication) {

        User user = userService.getUserByEmail(
                authentication.getName()
        ).orElse(null);

        if (user == null) {
            return ResponseEntity.status(401)
                    .body("User not found!");
        }

        // Check whether book exists
        bookService.getBookById(review.getBookId());

        review.setReviewId(null);
        review.setUserId(user.getUserId());

        return ResponseEntity.ok(
                reviewService.addReview(review)
        );
    }

    // Get Reviews By Book
    @GetMapping("/book/{bookId}")
    public List<Review> getReviewsByBook(
            @PathVariable Long bookId) {

        return reviewService.getReviewsByBook(bookId);
    }

    // Get Average Rating
    @GetMapping("/book/{bookId}/average")
    public Double getAverageRating(
            @PathVariable Long bookId) {

        return reviewService.getAverageRating(bookId);
    }
}