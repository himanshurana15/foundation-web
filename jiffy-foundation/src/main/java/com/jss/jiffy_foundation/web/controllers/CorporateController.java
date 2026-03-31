package com.jss.jiffy_foundation.web.controllers;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jss.jiffy_foundation.dao.services.CorporateService;
import com.jss.jiffy_foundation.dto.CorporateDTO;



@RestController
@RequestMapping("/api/corporate")
public class CorporateController {
	
	@Autowired
    private CorporateService corporateService;

	@PostMapping(value = "/corporate", consumes = "multipart/form-data")
    public ResponseEntity<String> createPartnership(@ModelAttribute CorporateDTO corporateDTO) {
        try {
            corporateService.saveCorporatePartnership(corporateDTO);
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
	


    @GetMapping("/files/{filename}")
    public ResponseEntity<Resource> getFile(@PathVariable String filename) throws IOException {
        return corporateService.getFile(filename);
    }


}
