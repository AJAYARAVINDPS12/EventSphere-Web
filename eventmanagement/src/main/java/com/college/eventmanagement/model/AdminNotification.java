package com.college.eventmanagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "admin-notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdminNotification {

    @Id
    private String id;

    private String adminEmail;
    private String title;
    private String message;
    private String type; // security, user, event, system
    private String time;
    private boolean unread = true;
    private String eventId;
}
