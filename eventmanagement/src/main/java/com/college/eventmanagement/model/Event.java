package com.college.eventmanagement.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "admin-create-events")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Event {

    @Id
    private String id;
    private String title;
    private String date;
    private String time;
    private String location;
    private String description;
    private String capacity;
    private String status;
    private String banner;
    private String eventType;
    private String price;
}
