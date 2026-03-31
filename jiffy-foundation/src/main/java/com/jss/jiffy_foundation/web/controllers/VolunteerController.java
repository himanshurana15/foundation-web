package com.jss.jiffy_foundation.web.controllers;
import com.jss.jiffy_foundation.dao.services.VolunteerService;
import com.jss.jiffy_foundation.dto.VolunteerDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/volunteers")
public class VolunteerController {

	@Autowired
	private VolunteerService volunteerService;
	
	@PostMapping(value = "/register", consumes = "multipart/form-data")
    public ResponseEntity<String> registerVolunteer(@ModelAttribute VolunteerDTO dto) {
        try {
        	volunteerService.registerVolunteer(dto);
            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body("Partnership request submitted successfully!");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error submitting partnership request: " + e.getMessage());
        }
    }
	
}
