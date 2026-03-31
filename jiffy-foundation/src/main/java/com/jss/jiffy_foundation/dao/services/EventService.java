
package com.jss.jiffy_foundation.dao.services;

import java.io.IOException;

import java.nio.file.Files;

import java.nio.file.Path;

import java.nio.file.Paths;

import java.nio.file.StandardCopyOption;

import java.util.Date;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.core.io.Resource;

import org.springframework.core.io.UrlResource;

import org.springframework.http.HttpHeaders;

import org.springframework.http.MediaType;

import org.springframework.http.ResponseEntity;

import org.springframework.stereotype.Service;

import org.springframework.web.multipart.MultipartFile;

import com.jss.jiffy_foundation.dao.entities.TblEvent;
import com.jss.jiffy_foundation.dao.repository.EventRepository;

import com.jss.jiffy_foundation.dto.EventDTO;

import jakarta.persistence.EntityNotFoundException;

@Service

public class EventService {

	@Autowired

	private EventRepository repository;

	private final String uploadDir = "uploads"; // tumhara uploads folder

	private String capitalizeFirstLetter(String value) {
		if (value == null || value.isEmpty()) {
			return value;
		}
		return value.substring(0, 1).toUpperCase() + value.substring(1).toLowerCase();
	}

	public TblEvent saveEvent(EventDTO dto) throws IOException {
		TblEvent event = new TblEvent();
		event.setEventTitle(capitalizeFirstLetter(dto.getEventTitle()));
		event.setEventMessage(dto.getEventMessage());
		event.setEventLocation(dto.getEventLocation());
		event.setEventDate(dto.getEventDate());
		event.setStatus(TblEvent.Status.Active);
		event.setCreationDate(new Date());
		event.setUpdatedDate(new Date());
		String uploadDir = "uploads/";
		MultipartFile imageFile = dto.getImageFile();
		if (imageFile != null && !imageFile.isEmpty()) {
			String imageFileName = System.currentTimeMillis() + "_" + imageFile.getOriginalFilename();
			Path imagePath = Paths.get(uploadDir, imageFileName);
			Files.createDirectories(imagePath.getParent());
			Files.copy(imageFile.getInputStream(), imagePath, StandardCopyOption.REPLACE_EXISTING);
			event.setImage(imageFileName);
		}
		return repository.save(event);
	}

	public TblEvent updateEvent(int eventId, EventDTO dto) throws IOException {
		TblEvent event = repository.findById(eventId)
				.orElseThrow(() -> new EntityNotFoundException("Event not found with id " + eventId));
		if (dto.getEventTitle() != null && !dto.getEventTitle().isEmpty()) {
			event.setEventTitle(capitalizeFirstLetter(dto.getEventTitle()));
		}
		if (dto.getEventMessage() != null && !dto.getEventMessage().isEmpty()) {
			event.setEventMessage(dto.getEventMessage());
		}
		if (dto.getEventLocation() != null && !dto.getEventLocation().isEmpty()) {
			event.setEventLocation(dto.getEventLocation());
		}
		if (dto.getEventDate() != null) {
			event.setEventDate(dto.getEventDate());
		}
		event.setUpdatedDate(new Date());
		MultipartFile imageFile = dto.getImageFile();
		if (imageFile != null && !imageFile.isEmpty()) {
			return repository.save(event);
		}
		return repository.save(event);
	}

	public TblEvent toggleMemberStatus(Integer eventId) {
		TblEvent event = repository.findById(eventId)
				.orElseThrow(() -> new EntityNotFoundException("Team Member not found with id " + eventId));
		if (event.getStatus() == TblEvent.Status.Active) {
			event.setStatus(TblEvent.Status.Inactive);
		} else {
			event.setStatus(TblEvent.Status.Active);
		}
		return repository.save(event);
	}

	public ResponseEntity<Resource> getImage(String filename) {
		try {
			Path filePath = Paths.get(uploadDir).resolve(filename).normalize();
			Resource resource = new UrlResource(filePath.toUri());
			if (!resource.exists()) {
				return ResponseEntity.notFound().build();
			}
			return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG)
					.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
					.body(resource);
		} catch (Exception e) {
			return ResponseEntity.internalServerError().build();
		}
	}

	public List<TblEvent> getAllEvents() {
		return repository.findAll();
	}

}
