package com.college.eventmanagement.repository;

import com.college.eventmanagement.model.FreeRegistration;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RegistrationRepository extends MongoRepository<FreeRegistration, String> {
    @org.springframework.data.mongodb.repository.Query("{'userEmail': ?0}")
    java.util.List<FreeRegistration> findByUserEmail(String userEmail);

    @org.springframework.data.mongodb.repository.Query("{'eventId': ?0}")
    java.util.List<FreeRegistration> findByEventId(String eventId);
}
