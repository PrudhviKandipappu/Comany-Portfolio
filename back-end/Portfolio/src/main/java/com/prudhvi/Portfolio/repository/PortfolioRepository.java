package com.prudhvi.Portfolio.repository;

import com.prudhvi.Portfolio.model.Portfolio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {
    List<Portfolio> findByCategory(String category); // For filtering
    @Query("SELECT p FROM Portfolio p WHERE p.status = :status") // Custom if needed
    List<Portfolio> findByStatus(@Param("status") String status);

    boolean existsByTitle(String title);
}
