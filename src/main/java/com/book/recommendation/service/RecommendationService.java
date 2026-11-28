
package com.book.recommendation.service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.book.recommendation.entity.Book;
import com.book.recommendation.entity.Review;
import com.book.recommendation.repository.BookRepository;
import com.book.recommendation.repository.ReviewRepository;

@Service
public class RecommendationService {

    private final BookRepository bookRepository;
    private final ReviewRepository reviewRepository;

    public RecommendationService(
            BookRepository bookRepository,
            ReviewRepository reviewRepository) {

        this.bookRepository = bookRepository;
        this.reviewRepository = reviewRepository;
    }

    // Personalized Book Recommendations
    public List<Book> getRecommendations(Long userId) {

        // Get all user reviews
        List<Review> reviews =
                reviewRepository.findByUserId(userId);

        // Find already reviewed books
        Set<Long> reviewedBookIds = reviews.stream()
                .map(Review::getBookId)
                .collect(Collectors.toSet());

        // Calculate category preference scores
        Map<String, Double> categoryScores = reviews.stream()
                .collect(Collectors.groupingBy(
                        review -> bookRepository.findById(
                                review.getBookId())
                                .map(Book::getCategory)
                                .orElse(""),
                        Collectors.averagingInt(Review::getRating)
                ));

        // Select categories with average rating >= 4
        Set<String> likedCategories = categoryScores.entrySet()
                .stream()
                .filter(entry -> entry.getValue() >= 4.0)
                .map(entry -> entry.getKey().toLowerCase())
                .collect(Collectors.toSet());

        // Get all available books
        List<Book> allBooks = bookRepository.findAll();

        // Recommend books
        List<Book> recommendations = allBooks.stream()

                .filter(book -> book.getCategory() != null)

                .filter(book -> !reviewedBookIds.contains(
                        book.getBookId()))

                .filter(book -> likedCategories.contains(
                        book.getCategory().toLowerCase()))

                .sorted(Comparator.comparing(
                        Book::getRating,
                        Comparator.nullsLast(
                                Comparator.reverseOrder())))

                .collect(Collectors.toList());

        // New users: recommend highest-rated books
        if (reviews.isEmpty() || recommendations.isEmpty()) {

            return allBooks.stream()

                    .filter(book -> !reviewedBookIds.contains(
                            book.getBookId()))

                    .sorted(Comparator.comparing(
                            Book::getRating,
                            Comparator.nullsLast(
                                    Comparator.reverseOrder())))

                    .limit(10)

                    .collect(Collectors.toList());
        }

        return recommendations;
    }
}
