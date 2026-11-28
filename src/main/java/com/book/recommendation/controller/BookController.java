
package com.book.recommendation.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.book.recommendation.entity.Book;
import com.book.recommendation.service.BookService;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    // Add Book
    @PostMapping
    public ResponseEntity<Book> addBook(
            @Valid @RequestBody Book book) {

        return ResponseEntity.ok(
                bookService.saveBook(book)
        );
    }

    // Get All Books
    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    // Get Book By ID
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                bookService.getBookById(id)
        );
    }

    // Update Book
    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(
            @PathVariable Long id,
            @Valid @RequestBody Book book) {

        bookService.getBookById(id);

        book.setBookId(id);

        return ResponseEntity.ok(
                bookService.saveBook(book)
        );
    }

    // Delete Book
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBook(
            @PathVariable Long id) {

        bookService.deleteBook(id);

        return ResponseEntity.ok(
                "Book deleted successfully!"
        );
    }

    // Search Books
    @GetMapping("/search")
    public List<Book> searchBooks(
            @RequestParam String keyword) {

        return bookService.searchBooks(keyword);
    }

    // Get Books By Category
    @GetMapping("/category/{category}")
    public List<Book> getBooksByCategory(
            @PathVariable String category) {

        return bookService.getBooksByCategory(category);
    }

    // Get Books By Rating
    @GetMapping("/rating")
    public List<Book> getBooksByRating(
            @RequestParam Double rating) {

        return bookService.getBooksByRating(rating);
    }
}
