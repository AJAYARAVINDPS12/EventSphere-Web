package com.college.eventmanagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "user-notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserNotification {

    @Id
    private String id;

    private String userEmail;
    private String title;
    private String message;
    private String type; // info, event, success
    private String time;
    private boolean unread = true;
    private String eventId;
}
