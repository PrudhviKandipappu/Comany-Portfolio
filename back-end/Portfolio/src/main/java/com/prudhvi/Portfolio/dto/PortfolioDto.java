package com.prudhvi.Portfolio.dto;

import lombok.Data;

import java.util.List;

@Data
public class PortfolioDto {
    private Long id;
    private String title;
    private String description;
    private List<String> features; // Parsed from JSON
    private List<String> process;
    private List<String> techStack;
    private String category;
    private String status;
    private String imageUrl;
    private String learnMoreUrl;
    private String repoUrl;
}
