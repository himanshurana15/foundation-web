package com.jss.jiffy_foundation.web.controllers;

import com.jss.jiffy_foundation.dao.entities.TblTeamMember;
import com.jss.jiffy_foundation.dao.services.TeamMemberService;
import com.jss.jiffy_foundation.dto.TeamMemberDTO;

import jakarta.persistence.EntityNotFoundException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamMemberController {

    @Autowired
    private TeamMemberService memberService;

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<?> createMember(@ModelAttribute TeamMemberDTO dto) {
        try {
            return new ResponseEntity<>(memberService.createMember(dto), HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Error creating member: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/all")
    public ResponseEntity<List<TblTeamMember>> getAllMembers() {
        return new ResponseEntity<>(memberService.getAllMembers(), HttpStatus.OK);
    }
    
    @PostMapping(value = "/update/{id}", consumes = "multipart/form-data")
    public ResponseEntity<?> updateMemberUsingPost(
            @PathVariable Integer id, 
            @ModelAttribute TeamMemberDTO dto) {
        try {
            return new ResponseEntity<>(memberService.updateMember(id, dto), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error updating member: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    @PostMapping("/{id}/toggle-status")
    public ResponseEntity<?> toggleMemberStatus(@PathVariable Integer id) {
        try {
            TblTeamMember updatedMember = memberService.toggleMemberStatus(id);
            return new ResponseEntity<>(updatedMember, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>("Error toggling member status", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    @GetMapping("/image/{filename}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename) {
        return memberService.getImage(filename);
    }
}
