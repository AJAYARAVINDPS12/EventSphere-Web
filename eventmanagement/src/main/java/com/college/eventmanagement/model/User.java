package com.college.eventmanagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    private String id;

    private String name;
    private String email;
    private String password;
    private String role; // ADMIN or USER
    private boolean isActive = true;
    
    // New Profile Fields
    private String phone;
    private String college;
    private String bio;
}