package com.jss.jiffy_foundation.web.controllers;

import com.jss.jiffy_foundation.dao.entities.TblAuth;
import com.jss.jiffy_foundation.dao.services.AuthService;
import com.jss.jiffy_foundation.dto.LoginRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/create")
    public ResponseEntity<TblAuth> createUser(@RequestBody TblAuth user) {
        TblAuth createdUser = authService.createUser(user);
        return ResponseEntity.ok(createdUser);
    }

    @GetMapping("/all")
    public ResponseEntity<List<TblAuth>> getAllUsers() {
        return ResponseEntity.ok(authService.getAllUsers());
	    }

    @GetMapping("/{id}")
    public ResponseEntity<TblAuth> getUserById(@PathVariable int id) {
        TblAuth user = authService.getUserById(id);
        if (user != null) {
            return ResponseEntity.ok(user);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        TblAuth user = authService.loginUser(loginRequest.getEmail(), loginRequest.getPassword());

        if (user != null) {
            return ResponseEntity.ok(user); // yaha se pura user object aayega, including userId
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
        }
    }


    @PutMapping("/update/{id}")
    public ResponseEntity<TblAuth> updateUser(@PathVariable int id, @RequestBody TblAuth user) {
        TblAuth updatedUser = authService.updateUser(id, user);
        if (updatedUser != null) {
            return ResponseEntity.ok(updatedUser);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable int id) {
        boolean deleted = authService.deleteUser(id);
        if (deleted) {
            return ResponseEntity.ok("User deleted successfully");
        }
        return ResponseEntity.notFound().build();
    }
}
