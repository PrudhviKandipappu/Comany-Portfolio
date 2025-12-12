package com.prudhvi.Portfolio.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class Portfolio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, columnDefinition = "JSON")
    private String features; // Store as JSON string; parse in service

    @Column(columnDefinition = "JSON")
    private String process;

    @Column(nullable = false, columnDefinition = "JSON")
    private String techStack;

    @Column(nullable = false)
    private String category;

    @Column(length = 50)
    private String status;

    @Column(nullable = false)
    private String imageUrl;

    @Column(length = 500)
    private String learnMoreUrl;

    @Column(length = 500)
    private String repoUrl;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();
}
