package com.college.eventmanagement.repository;

import com.college.eventmanagement.model.UserNotification;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface UserNotificationRepository extends MongoRepository<UserNotification, String> {
    List<UserNotification> findByUserEmail(String userEmail);
}
