package com.college.eventmanagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "user-free-registered-events")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FreeRegistration {

    @Id
    private String id;

    private String eventId;
    private String eventTitle;
    private String eventDate;
    private String eventLocation;
    
    private String userName;
    private String userEmail;
    private String userPhone;
    private String collegeId;
    private String registrationDate;
}
