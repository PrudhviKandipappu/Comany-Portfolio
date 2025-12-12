package com.prudhvi.Portfolio.service;

import com.prudhvi.Portfolio.model.ContactDetails;
import com.prudhvi.Portfolio.repository.ContactDetailsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ContactDetailsService {

    @Autowired private ContactDetailsRepository repo;

    public void saveContact(ContactDetails contact) {
        repo.save(contact);
    }
}
