package com.book.recommendation.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.book.recommendation.entity.Review;
import com.book.recommendation.repository.ReviewRepository;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    // Add a review
    public Review addReview(Review review) {

        if (review.getRating() == null ||
                review.getRating() < 1 ||
                review.getRating() > 5) {
            throw new IllegalArgumentException(
                    "Rating must be between 1 and 5");
        }

        return reviewRepository.save(review);
    }

    // Get reviews by book ID
    public List<Review> getReviewsByBook(Long bookId) {
        return reviewRepository.findByBookId(bookId);
    }

    // Get reviews by user ID
    public List<Review> getReviewsByUser(Long userId) {
        return reviewRepository.findByUserId(userId);
    }

    // Get average rating of a book
    public Double getAverageRating(Long bookId) {
        Double average =
                reviewRepository.findAverageRatingByBookId(bookId);

        return average != null ? average : 0.0;
    }
}