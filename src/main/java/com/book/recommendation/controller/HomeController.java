package com.book.recommendation.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {

        return "Welcome to Book Recommendation System!";
    }

    @GetMapping("/about")
    public String about() {

        return "This is a Book Recommendation System developed using Spring Boot and MySQL.";
    }
}