package com.prudhvi.Portfolio.service;

import com.prudhvi.Portfolio.dto.PortfolioDto;
import com.prudhvi.Portfolio.model.Portfolio;
import com.prudhvi.Portfolio.repository.PortfolioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class PortfolioService {
    @Autowired
    private PortfolioRepository repo;

    private final ObjectMapper objectMapper = new ObjectMapper(); // For JSON

    public List<PortfolioDto> getAllProjects() {
        return repo.findAll().stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public Optional<PortfolioDto> getProjectById(Long id) {
        return repo.findById(id).map(this::toDto);
    }

    private PortfolioDto toDto(Portfolio entity) {
        PortfolioDto dto = new PortfolioDto();
        dto.setId(entity.getId());
        dto.setTitle(entity.getTitle());
        // Parse JSON
        dto.setFeatures(objectMapper.readValue(entity.getFeatures(), new TypeReference<List<String>>() {}));
        dto.setTechStack(objectMapper.readValue(entity.getTechStack(), new TypeReference<List<String>>() {}));
        if (entity.getProcess() != null) {
            dto.setProcess(objectMapper.readValue(entity.getProcess(), new TypeReference<List<String>>() {}));
        }

        dto.setDescription(entity.getDescription());
        dto.setCategory(entity.getCategory());
        dto.setStatus(entity.getStatus());
        dto.setImageUrl(entity.getImageUrl());
        dto.setRepoUrl(entity.getRepoUrl());
        dto.setLearnMoreUrl(entity.getLearnMoreUrl());

        return dto;
    }

    public List<PortfolioDto> getByCategory(String category) {
        return repo.findByCategory(category).stream().map(this::toDto).collect(Collectors.toList());
    }

    public PortfolioDto createProject(PortfolioDto dto) {
        Portfolio entity = toEntity(dto); // Convert (see below)
        entity = repo.save(entity);
        return toDto(entity); // Returns with generated ID
    }

    public boolean existsByTitle(String title) {
        return repo.existsByTitle(title); // Add this query method to repo
    }

    private Portfolio toEntity(PortfolioDto dto) {
        Portfolio entity = new Portfolio();
        entity.setTitle(dto.getTitle());
        entity.setDescription(dto.getDescription());
        entity.setCategory(dto.getCategory());
        entity.setStatus(dto.getStatus());
        entity.setImageUrl(dto.getImageUrl());
        entity.setLearnMoreUrl(dto.getLearnMoreUrl());
        entity.setRepoUrl(dto.getRepoUrl());
        entity.setUpdatedAt(LocalDateTime.now()); // Trigger update

        // Parse lists to JSON strings

        entity.setFeatures(objectMapper.writeValueAsString(dto.getFeatures()));
        entity.setTechStack(objectMapper.writeValueAsString(dto.getTechStack()));
        if (dto.getProcess() != null) {
            entity.setProcess(objectMapper.writeValueAsString(dto.getProcess()));
        }

        return entity;
    }
}
