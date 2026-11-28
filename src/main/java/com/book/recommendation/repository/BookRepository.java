
package com.book.recommendation.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.book.recommendation.entity.Book;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    // Search books by title or author
    List<Book> findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(
            String title, String author);

    // Find books by category
    List<Book> findByCategoryIgnoreCase(String category);

    // Find books by minimum rating
    List<Book> findByRatingGreaterThanEqual(Double rating);
}
