package com.college.eventmanagement.repository;

import com.college.eventmanagement.model.Event;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface EventRepository extends MongoRepository<Event, String> {
}
