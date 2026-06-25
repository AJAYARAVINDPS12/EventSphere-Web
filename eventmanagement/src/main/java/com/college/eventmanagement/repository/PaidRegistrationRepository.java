package com.college.eventmanagement.repository;

import com.college.eventmanagement.model.PaidRegistration;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaidRegistrationRepository extends MongoRepository<PaidRegistration, String> {
    @org.springframework.data.mongodb.repository.Query("{'userEmail': ?0}")
    java.util.List<PaidRegistration> findByUserEmail(String userEmail);

    @org.springframework.data.mongodb.repository.Query("{'eventId': ?0}")
    java.util.List<PaidRegistration> findByEventId(String eventId);
}
