package com.book.recommendation.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.book.recommendation.entity.Review;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    // Find all reviews for a particular book
    List<Review> findByBookId(Long bookId);

    // Find all reviews written by a particular user
    List<Review> findByUserId(Long userId);

    // Calculate average rating of a book
    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.bookId = :bookId")
    Double findAverageRatingByBookId(@Param("bookId") Long bookId);
}