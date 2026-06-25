package com.college.eventmanagement.controller;

import com.college.eventmanagement.dto.AuthResponse;
import com.college.eventmanagement.dto.LoginRequest;
import com.college.eventmanagement.dto.RegisterRequest;
import com.college.eventmanagement.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
    @PostMapping("/admin-login")
    public ResponseEntity<AuthResponse> adminLogin(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.adminLogin(request));
    }

    @GetMapping("/admin-profile")
    public ResponseEntity<?> getAdminProfile() {
        return ResponseEntity.ok(authService.getAdminProfile());
    }

    @PostMapping("/admin-update-password")
    public ResponseEntity<AuthResponse> updateAdminPassword(@RequestBody java.util.Map<String, String> request) {
        return ResponseEntity.ok(authService.updateAdminPassword(request));
    }

    @GetMapping("/users/all")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(authService.getAllUsers());
    }

    @GetMapping("/user-profile/{email}")
    public ResponseEntity<?> getUserProfile(@PathVariable String email) {
        return authService.getUserByEmail(email)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/user-update-password")
    public ResponseEntity<AuthResponse> updateUserPassword(@RequestBody java.util.Map<String, String> request) {
        return ResponseEntity.ok(authService.updateUserPassword(request));
    }

    @PostMapping("/update-status")
    public ResponseEntity<AuthResponse> updateStatus(@RequestBody java.util.Map<String, Object> request) {
        return ResponseEntity.ok(authService.updateActiveStatus((String)request.get("email"), (Boolean)request.get("status")));
    }

    @PostMapping("/user-update-profile")
    public ResponseEntity<AuthResponse> updateUserProfile(@RequestBody java.util.Map<String, String> request) {
        return ResponseEntity.ok(authService.updateProfile(request));
    }
}
