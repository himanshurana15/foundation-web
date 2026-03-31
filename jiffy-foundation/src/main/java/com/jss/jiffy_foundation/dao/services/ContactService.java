package com.jss.jiffy_foundation.dao.services;

import java.util.Date;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.jss.jiffy_foundation.dao.entities.TblContact;
import com.jss.jiffy_foundation.dao.repository.ContactRepository;
import com.jss.jiffy_foundation.dto.ContactDTO;

@Service
public class ContactService {

	@Autowired
	private ContactRepository repository;

	private String capitalizeFirstLetter(String value) {
		if (value == null || value.isEmpty()) {
			return value;
		}
		return value.substring(0, 1).toUpperCase() + value.substring(1).toLowerCase();
	}

	public TblContact saveContact(ContactDTO contactDto) {
		TblContact contact = new TblContact();
		contact.setFull_name(capitalizeFirstLetter(contactDto.getFullName()));
		contact.setEmail(contactDto.getEmail());
		contact.setMessages(contactDto.getMessages());
		contact.setSubject(contactDto.getSubject());
		contact.setCreationDate(new Date());
		return repository.save(contact);

	}
}
