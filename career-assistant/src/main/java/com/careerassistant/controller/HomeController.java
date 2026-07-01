package com.careerassistant.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/")
    public ResponseEntity<Map<String, String>> home() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "message", "Welcome to the AI Career Assistant Spring Boot Backend API!",
            "instructions", "Please register at POST /api/auth/register or login at POST /api/auth/login to retrieve a JWT token. Pass the token as 'Authorization: Bearer <token>' in the header of subsequent requests."
        ));
    }
}
