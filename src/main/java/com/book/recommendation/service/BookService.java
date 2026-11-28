
package com.book.recommendation.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.book.recommendation.entity.Book;
import com.book.recommendation.repository.BookRepository;
import com.book.recommendation.exception.ResourceNotFoundException;

@Service
public class BookService {

    private final BookRepository bookRepository;

    // Constructor Injection
    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    // Add or Update Book
    public Book saveBook(Book book) {
        return bookRepository.save(book);
    }

    // Get All Books
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    // Get Book By ID
    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Book not found with ID: " + id
                        )
                );
    }

    // Delete Book
    public void deleteBook(Long id) {

        Book book = getBookById(id);

        bookRepository.delete(book);
    }

    // Search books by title or author
    public List<Book> searchBooks(String keyword) {
        return bookRepository
                .findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(
                        keyword, keyword
                );
    }

    // Find books by category
    public List<Book> getBooksByCategory(String category) {
        return bookRepository.findByCategoryIgnoreCase(category);
    }

    // Find books by minimum rating
    public List<Book> getBooksByRating(Double rating) {
        return bookRepository.findByRatingGreaterThanEqual(rating);
    }
}
