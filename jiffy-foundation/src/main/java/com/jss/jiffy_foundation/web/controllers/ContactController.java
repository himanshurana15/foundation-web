package com.jss.jiffy_foundation.web.controllers;

import com.jss.jiffy_foundation.dao.services.ContactService;
import com.jss.jiffy_foundation.dto.ContactDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

	@Autowired
	private ContactService contactService;

	@PostMapping("/create")
	public ResponseEntity<String> createContact(@RequestBody ContactDTO contactDTO) {
		try {
			contactService.saveContact(contactDTO);
			return new ResponseEntity<>("Contact message saved successfully!", HttpStatus.CREATED);
		} catch (Exception e) {
			return new ResponseEntity<>("Error saving contact message.", HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
}
