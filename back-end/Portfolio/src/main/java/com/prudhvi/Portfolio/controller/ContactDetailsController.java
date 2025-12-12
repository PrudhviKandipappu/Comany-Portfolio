package com.prudhvi.Portfolio.controller;

import com.prudhvi.Portfolio.model.ContactDetails;
import com.prudhvi.Portfolio.service.ContactDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173", methods = {RequestMethod.POST}, allowedHeaders = "*")
public class ContactDetailsController {

    @Autowired private ContactDetailsService service;

    @PostMapping
    public ResponseEntity<?> contactSubmit(@RequestBody ContactDetails contact) {
        service.saveContact(contact);
        return ResponseEntity.ok(Map.of("message", "Form submitted successfully"));
    }
}
