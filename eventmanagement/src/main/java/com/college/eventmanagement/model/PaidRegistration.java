package com.college.eventmanagement.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "user-paid-registered-events")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaidRegistration {

    @Id
    private String id;

    private String eventId;
    private String eventTitle;
    private String eventDate;
    private String eventLocation;
    private String eventPrice;
    
    private String userName;
    private String userEmail;
    private String registrationDate;
    private String paymentStatus; // e.g., "Paid"
    private String transactionId;
}
