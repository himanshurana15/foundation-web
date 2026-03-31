package com.jss.jiffy_foundation.web.controllers;

import com.jss.jiffy_foundation.dao.entities.TblEvent;
import com.jss.jiffy_foundation.dao.services.EventService;
import com.jss.jiffy_foundation.dto.EventDTO;

import jakarta.persistence.EntityNotFoundException;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/events")
public class EventController {

	@Autowired
	private EventService eventService;

	@PostMapping(value = "/create", consumes = "multipart/form-data")
	public ResponseEntity<String> createEvent(@ModelAttribute EventDTO eventDTO) {
		try {
			eventService.saveEvent(eventDTO);
			return ResponseEntity.status(HttpStatus.CREATED).body("Partnership request submitted successfully!");
		} catch (Exception e) {
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error submitting partnership request: " + e.getMessage());
		}
	}

	@PutMapping("/events/update/{id}")
	public ResponseEntity<TblEvent> updateEvent(@PathVariable Integer id, @ModelAttribute EventDTO dto) {
		try {
			TblEvent updatedEvent = eventService.updateEvent(id, dto);
			return ResponseEntity.ok(updatedEvent);
		} catch (EntityNotFoundException e) {
			return ResponseEntity.notFound().build();
		} catch (IOException e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	@PostMapping("/{id}/toggle-status")
	public ResponseEntity<?> toggleMemberStatus(@PathVariable Integer id) {
		try {
			TblEvent updatedMember = eventService.toggleMemberStatus(id);
			return new ResponseEntity<>(updatedMember, HttpStatus.OK);
		} catch (EntityNotFoundException e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
		} catch (Exception e) {
			return new ResponseEntity<>("Error toggling member status", HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping("/image/{filename}")
	public ResponseEntity<Resource> getImage(@PathVariable String filename) {
		return eventService.getImage(filename);
	}

	@GetMapping("/all")
	public ResponseEntity<List<TblEvent>> getAllEvents() {
		try {
			List<TblEvent> events = eventService.getAllEvents();

			return new ResponseEntity<>(events, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
}
