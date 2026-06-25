package com.college.eventmanagement.service;

import com.college.eventmanagement.dto.AuthResponse;
import com.college.eventmanagement.dto.LoginRequest;
import com.college.eventmanagement.dto.RegisterRequest;
import com.college.eventmanagement.model.Admin;
import com.college.eventmanagement.model.User;
import com.college.eventmanagement.repository.AdminRepository;
import com.college.eventmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {
        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());
        if (existingUser.isPresent()) {
            return new AuthResponse("Email already registered", null);
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");
        
        userRepository.save(user);

        return new AuthResponse("User registered successfully", "mock-token-for-now");
    }

    public AuthResponse login(LoginRequest request) {
        Optional<User> user = userRepository.findByEmail(request.getEmail());
        
        if (user.isEmpty() || !passwordEncoder.matches(request.getPassword(), user.get().getPassword())) {
            return new AuthResponse("Invalid credentials", null);
        }

        return new AuthResponse("Login successful", "mock-token-for-now");
    }
    public AuthResponse adminLogin(LoginRequest request) {
        Optional<Admin> admin = adminRepository.findByEmail(request.getEmail());
        
        if (admin.isEmpty() || !passwordEncoder.matches(request.getPassword(), admin.get().getPassword())) {
            return new AuthResponse("Invalid credentials", null);
        }

        return new AuthResponse("Admin login successful", "mock-admin-token-for-now");
    }

    public Admin getAdminProfile() {
        return adminRepository.findAll().stream().findFirst().orElse(null);
    }

    public AuthResponse updateAdminPassword(java.util.Map<String, String> request) {
        Admin admin = getAdminProfile();
        if(admin == null) return new AuthResponse("Admin not found", null);

        if(!passwordEncoder.matches(request.get("currentPassword"), admin.getPassword())) {
            return new AuthResponse("Invalid current password", null);
        }
        
        admin.setPassword(passwordEncoder.encode(request.get("newPassword")));
        adminRepository.save(admin);
        return new AuthResponse("Password updated successfully", null);
    }

    public java.util.List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public AuthResponse updateUserPassword(java.util.Map<String, String> request) {
        String email = request.get("email");
        Optional<User> userOpt = userRepository.findByEmail(email);
        if(userOpt.isEmpty()) return new AuthResponse("User not found", null);

        User user = userOpt.get();
        if(!passwordEncoder.matches(request.get("currentPassword"), user.getPassword())) {
            return new AuthResponse("Invalid current password", null);
        }
        
        user.setPassword(passwordEncoder.encode(request.get("newPassword")));
        userRepository.save(user);
        return new AuthResponse("Password updated successfully", "success-token");
    }

    public AuthResponse updateActiveStatus(String email, boolean status) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if(userOpt.isEmpty()) return new AuthResponse("User not found", null);

        User user = userOpt.get();
        user.setActive(status); // Lombok generates setActive for isActive
        userRepository.save(user);
        return new AuthResponse("Status updated", "success");
    }

    public AuthResponse updateProfile(java.util.Map<String, String> request) {
        String email = request.get("email");
        Optional<User> userOpt = userRepository.findByEmail(email);
        if(userOpt.isEmpty()) return new AuthResponse("User not found", null);

        User user = userOpt.get();
        user.setName(request.get("name"));
        user.setPhone(request.get("phone"));
        user.setCollege(request.get("college"));
        user.setBio(request.get("bio"));
        
        userRepository.save(user);
        return new AuthResponse("Profile updated successfully", "success");
    }
}
