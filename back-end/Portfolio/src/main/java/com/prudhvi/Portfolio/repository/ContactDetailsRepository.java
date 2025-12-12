package com.prudhvi.Portfolio.repository;

import com.prudhvi.Portfolio.model.ContactDetails;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactDetailsRepository extends JpaRepository<ContactDetails, Long> {
}
