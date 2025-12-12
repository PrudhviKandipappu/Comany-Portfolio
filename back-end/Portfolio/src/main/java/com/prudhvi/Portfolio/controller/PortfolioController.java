package com.prudhvi.Portfolio.controller;

import com.prudhvi.Portfolio.dto.PortfolioDto;
import com.prudhvi.Portfolio.service.PortfolioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "http://localhost:5173", methods = {RequestMethod.GET, RequestMethod.POST}, allowedHeaders = "*")
public class PortfolioController {
    @Autowired
    private PortfolioService service; // See below

    @GetMapping
    public ResponseEntity<List<PortfolioDto>> getAllProjects() {
        return ResponseEntity.ok(service.getAllProjects());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PortfolioDto> getProjectById(@PathVariable Long id) {
        return service.getProjectById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<PortfolioDto>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(service.getByCategory(category));
    }

    @PostMapping
    public ResponseEntity<PortfolioDto> createProject(@RequestBody PortfolioDto projectDto) {
        // Skeptical: Check for duplicates (e.g., unique title)
        if (service.existsByTitle(projectDto.getTitle())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build(); // 409
        }

        PortfolioDto created = service.createProject(projectDto);
        URI location = URI.create("/api/portfolio/" + created.getId()); // For HATEOAS-style link

        return ResponseEntity
                .created(location)  // Sets 201 + Location header
                .body(created);
    }
}
