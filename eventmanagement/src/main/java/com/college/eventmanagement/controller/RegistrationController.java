package com.college.eventmanagement.controller;

import com.college.eventmanagement.model.FreeRegistration;
import com.college.eventmanagement.model.PaidRegistration;
import com.college.eventmanagement.model.AdminNotification;
import com.college.eventmanagement.model.UserNotification;
import com.college.eventmanagement.repository.RegistrationRepository;
import com.college.eventmanagement.repository.PaidRegistrationRepository;
import com.college.eventmanagement.repository.UserNotificationRepository;
import com.college.eventmanagement.repository.AdminNotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {

    @Autowired
    private RegistrationRepository registrationRepository;

    @Autowired
    private PaidRegistrationRepository paidRegistrationRepository;

    @Autowired
    private UserNotificationRepository userNotificationRepository;

    @Autowired
    private AdminNotificationRepository adminNotificationRepository;

    @PostMapping("/free")
    public ResponseEntity<FreeRegistration> registerFreeEvent(@RequestBody FreeRegistration registration) {
        registration.setRegistrationDate(LocalDateTime.now().toString());
        FreeRegistration savedReg = registrationRepository.save(registration);
        
        // Create Notification
        UserNotification notification = new UserNotification();
        notification.setUserEmail(registration.getUserEmail());
        notification.setTitle("Enrollment Success!");
        notification.setMessage("You have successfully registered for the free event: " + registration.getEventTitle());
        notification.setType("success");
        notification.setTime("Just now");
        notification.setUnread(true);
        notification.setEventId(registration.getEventId());
        userNotificationRepository.save(notification);
        
        // Notify admin about new free registration
        AdminNotification adminNote = new AdminNotification();
        adminNote.setAdminEmail("admin@eventsphere.com");
        adminNote.setTitle("New Registration");
        adminNote.setMessage("User " + registration.getUserName() + " registered for " + registration.getEventTitle());
        adminNote.setType("user");
        adminNote.setTime("Just now");
        adminNote.setUnread(true);
        adminNote.setEventId(registration.getEventId());
        adminNotificationRepository.save(adminNote);
        
        return ResponseEntity.ok(savedReg);
    }

    @PostMapping("/paid")
    public ResponseEntity<PaidRegistration> registerPaidEvent(@RequestBody PaidRegistration registration) {
        registration.setRegistrationDate(LocalDateTime.now().toString());
        registration.setPaymentStatus("Paid");
        PaidRegistration savedReg = paidRegistrationRepository.save(registration);
        
        // Create Notification
        UserNotification notification = new UserNotification();
        notification.setUserEmail(registration.getUserEmail());
        notification.setTitle("Payment Success!");
        notification.setMessage("Your enrollment for " + registration.getEventTitle() + " is confirmed. Payment successful.");
        notification.setType("success");
        notification.setTime("Just now");
        notification.setUnread(true);
        notification.setEventId(registration.getEventId());
        userNotificationRepository.save(notification);

        // Notify admin about new paid registration
        AdminNotification adminNote = new AdminNotification();
        adminNote.setAdminEmail("admin@eventsphere.com");
        adminNote.setTitle("Payment Confirmed");
        adminNote.setMessage(registration.getUserName() + " paid for " + registration.getEventTitle());
        adminNote.setType("security");
        adminNote.setTime("Just now");
        adminNote.setUnread(true);
        adminNote.setEventId(registration.getEventId());
        adminNotificationRepository.save(adminNote);
        
        return ResponseEntity.ok(savedReg);
    }

    @GetMapping("/user/{email}")
    public ResponseEntity<java.util.List<FreeRegistration>> getUserRegistrations(@PathVariable String email) {
        return ResponseEntity.ok(registrationRepository.findByUserEmail(email));
    }

    @GetMapping("/all")
    public ResponseEntity<java.util.List<FreeRegistration>> getAllRegistrations() {
        return ResponseEntity.ok(registrationRepository.findAll());
    }

    @GetMapping("/all-counts")
    public ResponseEntity<java.util.Map<String, Long>> getAllRegistrationCounts() {
        long freeCount = registrationRepository.count();
        long paidCount = paidRegistrationRepository.count();
        java.util.Map<String, Long> counts = new java.util.HashMap<>();
        counts.put("free", freeCount);
        counts.put("paid", paidCount);
        counts.put("total", freeCount + paidCount);
        return ResponseEntity.ok(counts);
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<java.util.List<FreeRegistration>> getEventRegistrations(@PathVariable String eventId) {
        return ResponseEntity.ok(registrationRepository.findByEventId(eventId));
    }

    @GetMapping("/paid/event/{eventId}")
    public ResponseEntity<java.util.List<PaidRegistration>> getEventPaidRegistrations(@PathVariable String eventId) {
        return ResponseEntity.ok(paidRegistrationRepository.findByEventId(eventId));
    }

    @GetMapping("/paid/user/{email}")
    public ResponseEntity<java.util.List<PaidRegistration>> getPaidUserRegistrations(@PathVariable String email) {
        return ResponseEntity.ok(paidRegistrationRepository.findByUserEmail(email));
    }

    @DeleteMapping("/free/{id}")
    public ResponseEntity<Void> unenrollFree(@PathVariable String id) {
        if (id != null) {
            registrationRepository.deleteById(id);
        }
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/paid/{id}")
    public ResponseEntity<Void> unenrollPaid(@PathVariable String id) {
        if (id != null) {
            paidRegistrationRepository.deleteById(id);
        }
        return ResponseEntity.ok().build();
    }

    // --- NOTIFICATIONS ---

    @GetMapping("/notifications/{email}")
    public ResponseEntity<java.util.List<UserNotification>> getUserNotifications(@PathVariable String email) {
        return ResponseEntity.ok(userNotificationRepository.findByUserEmail(email));
    }

    @DeleteMapping("/notifications/clear/{email}")
    public ResponseEntity<Void> clearNotifications(@PathVariable String email) {
        java.util.List<UserNotification> notifications = userNotificationRepository.findByUserEmail(email);
        userNotificationRepository.deleteAll(notifications);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/notifications/read/{id}")
    public ResponseEntity<Void> markAsRead(@PathVariable String id) {
        userNotificationRepository.findById(id).ifPresent(n -> {
            n.setUnread(false);
            userNotificationRepository.save(n);
        });
        return ResponseEntity.ok().build();
    }

    // --- ADMIN NOTIFICATIONS ---

    @GetMapping("/admin-notifications/{email}")
    public ResponseEntity<java.util.List<AdminNotification>> getAdminNotifications(@PathVariable String email) {
        return ResponseEntity.ok(adminNotificationRepository.findByAdminEmail(email));
    }

    @DeleteMapping("/admin-notifications/clear/{email}")
    public ResponseEntity<Void> clearAdminNotifications(@PathVariable String email) {
        java.util.List<AdminNotification> notifications = adminNotificationRepository.findByAdminEmail(email);
        adminNotificationRepository.deleteAll(notifications);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/admin-notifications/read/{id}")
    public ResponseEntity<Void> markAdminAsRead(@PathVariable String id) {
        adminNotificationRepository.findById(id).ifPresent(n -> {
            n.setUnread(false);
            adminNotificationRepository.save(n);
        });
        return ResponseEntity.ok().build();
    }
}
