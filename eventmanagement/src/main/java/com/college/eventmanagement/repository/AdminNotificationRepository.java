package com.college.eventmanagement.repository;

import com.college.eventmanagement.model.AdminNotification;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface AdminNotificationRepository extends MongoRepository<AdminNotification, String> {
    List<AdminNotification> findByAdminEmail(String adminEmail);
}
